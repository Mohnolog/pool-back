const User = require("../models/User");

const isAuthentificated = async (req, res, next) => {
  try {
    const receivedToken = req.headers.authorization?.replace("Bearer ", "");
    if (!receivedToken) {
      return res.status(401).json({ Error: "unauthorized" });
    }

    const existingUser = await User.findOne({ token: receivedToken }).select(
      "account _id userType"
    );
    if (!existingUser) {
      return res.status(401).json({ Error: "unauthorized" });
    }

    req.user = existingUser;
    return next();
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = isAuthentificated;
