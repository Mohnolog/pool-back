const express = require("express");
const router = express.Router();
// const isAuthentificated = require("../middlewares/isAuthentificated");
const User = require("../models/User");
const Collection = require("../models/Collection");

router.delete("/excess/delete/:id", async (req, res) => {
  try {
    const removeCollection = await Collection.findById(req.params.id);

    const removedCollection = await Collection.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Collection cancelled and owner updated",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
