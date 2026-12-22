const express = require("express");
const router = express.Router();
const isAuthentificated = require("../middlewares/isAuthentificated");
const User = require("../models/User");
const Collection = require("../models/Collection");

router.delete("/excess/delete/:id", isAuthentificated, async (req, res) => {
  try {
    const removeCollection = await Collection.findById(req.params.id);

    if (!removeCollection) {
      return res.status(404).json({ message: "Ticket introuvable" });
    }

    // Seul le propriétaire ou un Admin peut supprimer une collection
    if (
      req.user.userType !== "Admin" &&
      removeCollection.owner?.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Accès refusé" });
    }

    await Collection.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Le ticket a été supprimé",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
