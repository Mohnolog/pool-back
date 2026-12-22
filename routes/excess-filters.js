const express = require("express");
const router = express.Router();
const isAuthentificated = require("../middlewares/isAuthentificated");
const User = require("../models/User");
const Collection = require("../models/Collection");
const authorizeRoles = require("../middlewares/roleBase");

router.get(
  "/collections",
  isAuthentificated,
  authorizeRoles("Admin", "User"),
  async (req, res) => {
    try {
      // Un Admin voit tous les tickets, un utilisateur seulement les siens
      const filter =
        req.user.userType === "Admin" ? {} : { owner: req.user._id };
      const collection = await Collection.find(filter).populate(
        "owner",
        "account userType"
        // {
        //   path: "owner",
        //   select: "account userType",
        // }
      );
      const count = await Collection.countDocuments(filter);

      res.json({
        count: count,
        collection: collection,
        currentUserId: req.user._id,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: error.message });
    }
  }
);

module.exports = router;
