// Au-delà de 32 kg, un bagage n'est pas accepté : aucun calcul n'est fait
const MAX_BAG_WEIGHT = 32;

const isEmpty = (weight) =>
  weight === undefined || weight === null || weight === "";

const isValidWeight = (weight) =>
  isEmpty(weight) ||
  (typeof weight === "number" && weight >= 0 && weight <= MAX_BAG_WEIGHT);

const validateWeights = (req, res, next) => {
  req.body.weight = req.body.weight || {};
  req.body.freeAllowance = req.body.freeAllowance || {};

  const weights = [
    ...Object.values(req.body.weight),
    ...Object.values(req.body.freeAllowance),
  ];

  if (!weights.every(isValidWeight)) {
    return res.status(400).json({
      message: `Un bagage ne peut pas dépasser ${MAX_BAG_WEIGHT} kg`,
    });
  }

  return next();
};

module.exports = validateWeights;
