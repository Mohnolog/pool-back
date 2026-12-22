const express = require("express");
const router = express.Router();
const validator = require("validator");
const isAuthentificated = require("../middlewares/isAuthentificated");
const authorizeRoles = require("../middlewares/roleBase");

const uid2 = require("uid2");
const SHA256 = require("crypto-js/sha256");
const encBase64 = require("crypto-js/enc-base64");

// Middleware permettant de recevoir des formData
const fileUpload = require("express-fileupload");
// Fonction permettant de transformer un Buffer en Base64
const convertToBase64 = require("../tools/convertedToBase64");
const demoTickets = require("../tools/demoTickets");
// Import du package cloudinary
const cloudinary = require("cloudinary").v2;

const User = require("../models/User");
const Collection = require("../models/Collection");

// Champs publics : ne jamais renvoyer token, hash, salt
const PUBLIC_USER_FIELDS = "account userType";

router.post("/user/signup", fileUpload(), async (req, res) => {
  try {
    if (validator.isEmail(req.body.email)) {
      if (
        req.body.username &&
        req.body.password &&
        req.body.confirm &&
        req.body.userType
      ) {
        if (!["User", "Admin"].includes(req.body.userType)) {
          return res.status(400).json({ message: "Type de compte invalide" });
        }

        // Sans ADMIN_SECRET_KEY configurée, l'inscription Admin est refusée
        if (
          req.body.userType === "Admin" &&
          (!process.env.ADMIN_SECRET_KEY ||
            req.body.secretKey !== process.env.ADMIN_SECRET_KEY)
        ) {
          return res
            .status(403)
            .json({ message: "Clé administrateur invalide" });
        }

        if (req.body.password.length >= 8) {
          if (req.body.password === req.body.confirm) {
            const user = await User.findOne({ email: req.body.email });

            if (!user) {
              const salt = uid2(16);
              const token = uid2(32);
              const saltedPassword = req.body.password + salt;
              const hash = SHA256(saltedPassword).toString(encBase64);

              const newUser = new User({
                email: req.body.email,
                account: {
                  username: req.body.username,
                  avatar: Object,
                },
                userType: req.body.userType,
                token,
                hash,
                salt,
              });

              // Si je reçois une image, je l'upload sur cloudinary et j'enregistre le résultat dans la clef avatar de la clef account de mon nouvel utilisateur
              if (req.files?.avatar) {
                const result = await cloudinary.uploader.upload(
                  convertToBase64(req.files.avatar),
                  {
                    folder: `pool/user/${newUser._id}`,
                    public_id: "avatar",
                  }
                );
                newUser.account.avatar = result;
              }

              await newUser.save();
              const responseObject = {
                _id: newUser._id,
                email: newUser.email,
                token: newUser.token,
                account: newUser.account,
                userType: newUser.userType,
              };

              return res.status(201).json(responseObject);
            } else {
              res
                .status(400)
                .json({ message: "Un compte existe déjà avec cet email" });
            }
          } else {
            return res
              .status(400)
              .json({ message: "Les mots de passe doivent être identiques" });
          }
        } else {
          res.status(400).json({
            message: "Le mot de passe doit contenir au moins 8 caractères",
          });
        }
      } else {
        return res
          .status(400)
          .json({ message: "Tous les champs sont obligatoires" });
      }
    } else {
      res.status(400).json({ message: "Veuillez saisir un email valide" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.post("/user/login", async (req, res) => {
  try {
    const existingUser = await User.findOne({ email: req.body.email });

    if (!existingUser) {
      return res.status(401).json({
        message: "Utilisateur introuvable",
      });
    } else {
      const newSaltedPassword = req.body.password + existingUser.salt;
      // console.log(newSaltedPassword);
      const newHash = SHA256(newSaltedPassword).toString(encBase64);
      if (existingUser.hash !== newHash) {
        return res.status(401).json({
          message: "Mot de passe incorrect",
        });
      } else {
        const responseObject = {
          _id: existingUser._id,
          token: existingUser.token,
          account: existingUser.account,
          userType: existingUser.userType,
        };

        return res.status(200).json(responseObject);
      }
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Connexion sans inscription au compte de démonstration
router.post("/user/demo", async (req, res) => {
  try {
    // "demo" n'est pas un email valide : personne ne peut s'inscrire avec
    const demoUser = await User.findOneAndUpdate(
      { email: "demo" },
      {
        $setOnInsert: {
          account: { username: "Démo" },
          userType: "User",
          isDemo: true,
          token: uid2(32),
        },
      },
      { upsert: true, new: true }
    );

    // Chaque visiteur repart des mêmes exemples
    await Collection.deleteMany({ owner: demoUser._id });
    await Collection.insertMany(demoTickets(demoUser._id));

    return res.status(200).json({
      _id: demoUser._id,
      token: demoUser.token,
      account: demoUser.account,
      userType: demoUser.userType,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.get(
  "/getAllUsers",
  isAuthentificated,
  authorizeRoles("Admin"),
  async (req, res) => {
    try {
      const allUsers = await User.find({}).select(PUBLIC_USER_FIELDS);

      res.send({
        status: "ok",
        data: allUsers,
        currentUserId: req.user._id,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

router.get("/user/:userId", isAuthentificated, async (req, res) => {
  try {
    const userId = req.params.userId;

    // Seul l'utilisateur lui-même ou un Admin peut consulter un compte
    if (req.user.userType !== "Admin" && req.user._id.toString() !== userId) {
      return res.status(403).json({ message: "Accès refusé" });
    }

    const user = await User.findById(userId).select(PUBLIC_USER_FIELDS);

    res.send({ status: "ok", data: user, currentUserId: req.user._id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete("/user/delete/:userId", isAuthentificated, async (req, res) => {
  try {
    const userId = req.params.userId;

    // Seul l'utilisateur lui-même ou un Admin peut supprimer un compte
    if (req.user.userType !== "Admin" && req.user._id.toString() !== userId) {
      return res.status(403).json({ message: "Accès refusé" });
    }

    const userToRemove = await User.findById(req.params.userId);

    if (userToRemove?.isDemo) {
      return res.status(403).json({
        message: "Le compte de démonstration ne peut pas être supprimé",
      });
    }

    if (userToRemove) {
      if (userToRemove.account.avatar) {
        await cloudinary.uploader
          .destroy(`pool/user/${userId}/avatar`)
          .then((result) => console.log(result));
        await User.findByIdAndDelete(userId);
        await Collection.deleteMany({ owner: userId });
      } else {
        await User.findByIdAndDelete(userId);
        await Collection.deleteMany({ owner: userId });
      }
      res.status(200).json({
        message: "Le compte et ses tickets ont été supprimés",
      });
    } else {
      res.status(200).json({
        message: "Utilisateur introuvable",
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
