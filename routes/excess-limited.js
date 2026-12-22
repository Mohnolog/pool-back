const express = require("express");
const router = express.Router();
const isAuthentificated = require("../middlewares/isAuthentificated");
const User = require("../models/User");
const Collection = require("../models/Collection");
const authorizeRoles = require("../middlewares/roleBase");

router.get(
  "/user/collections",
  isAuthentificated,
  authorizeRoles("Admin", "User"),
  async (req, res) => {
    try {
      const collection = await Collection.find().populate(
        "owner",
        "account userType"
        // {
        //   path: "owner",
        //   select: "account userType",
        // }
      );

      const count = await Collection.countDocuments();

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
