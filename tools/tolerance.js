const tolerance = (req, res, next) => {
  const weightReq = Object.keys(req.body.weight);

  for (let k = 0; k < weightReq.length; k++) {
    const weight = req.body.weight[weightReq[k]];
    // Tolérance : jusqu'à 24 kg, le bagage est compté 23 kg
    if (weight > 23 && weight <= 24) {
      req.body.weight[weightReq[k]] = 23;
    }
  }

  return next();
};

module.exports = tolerance;
