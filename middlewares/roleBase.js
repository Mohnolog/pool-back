const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.userType)) {
      return res.status(403).json({ message: "Accès refusé" });
    }
    next();
  };
};
module.exports = authorizeRoles;
