const express = require("express");
const router = express.Router();
const isAuthentificated = require("../middlewares/isAuthentificated");
const User = require("../models/User");
const Collection = require("../models/Collection");

router.delete("/excess/delete/:id", isAuthentificated, async (req, res) => {
  try {
    const removeCollection = await Collection.findById(req.params.id);

    if (!removeCollection) {
      return res.status(404).json({ message: "Collection not found" });
    }

    // Seul le propriétaire ou un Admin peut supprimer une collection
    if (
      req.user.userType !== "Admin" &&
      removeCollection.owner?.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    await Collection.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Collection cancelled and owner updated",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
