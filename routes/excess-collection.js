const express = require("express");
const router = express.Router();
const isAuthentificated = require("../middlewares/isAuthentificated");
const User = require("../models/User");
const Collection = require("../models/Collection");

router.get("/collection/:id", isAuthentificated, async (req, res) => {
  try {
    const collection = await Collection.findById(req.params.id).populate(
      "owner",
      "account userType"
      //   {
      //   path: "owner",
      //   select: "account userType",
      // }
    );

    if (!collection) {
      return res.status(404).json({ message: "Ticket introuvable" });
    }

    // Seul le propriétaire ou un Admin peut consulter un ticket
    if (
      req.user.userType !== "Admin" &&
      collection.owner?._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Accès refusé" });
    }

    res.json({
      collection: collection,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;
