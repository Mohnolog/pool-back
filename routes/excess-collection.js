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

    res.json({
      collection: collection,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;
