const express = require("express");
const router = express.Router();
const isAuthentificated = require("../middlewares/isAuthentificated");

const User = require("../models/User");
const Collection = require("../models/Collection");
const validateWeights = require("../middlewares/validateWeights");
const tolerance = require("../tools/tolerance");

router.post(
  "/excess/create",
  isAuthentificated,
  validateWeights,
  tolerance,
  async (req, res) => {
    try {
      const { a, b, c, d, e, f, g, h, i, j } = req.body.weight;

      const newCollection = new Collection({
        weight: [],
        freeAllowance: [],
        date: new Date().toLocaleString("fr-FR"),
        owner: req.user,
      });

      const weight = newCollection.weight;
      if (!a) {
        weight.push(null);
      } else {
        weight.push(a);
      }

      if (!b) {
        weight.push(null);
      } else {
        weight.push(b);
      }

      if (!c) {
        weight.push(null);
      } else {
        weight.push(c);
      }
      if (!d) {
        weight.push(null);
      } else {
        weight.push(d);
      }
      if (!e) {
        weight.push(null);
      } else {
        weight.push(e);
      }
      if (!f) {
        weight.push(null);
      } else {
        weight.push(f);
      }
      if (!g) {
        weight.push(null);
      } else {
        weight.push(g);
      }
      if (!h) {
        weight.push(null);
      } else {
        weight.push(h);
      }
      if (!i) {
        weight.push(null);
      } else {
        weight.push(i);
      }
      if (!j) {
        weight.push(null);
      } else {
        weight.push(j);
      }

      let yBags = 0;
      let overAllNonJWeight = 0;
      const bagsCount = Object.keys(req.body.weight);
      for (let k = 0; k < bagsCount.length; k++) {
        if (req.body.weight[bagsCount[k]]) {
          yBags++;
          overAllNonJWeight = overAllNonJWeight + req.body.weight[bagsCount[k]];
        }
      }
      // console.log(yBags);
      // console.log(overAllNonJWeight);
      newCollection.yBags.push(yBags);

      const { l, m, n, o, p, q, r, s, t, u } = req.body.freeAllowance;
      const freeAllowance = newCollection.freeAllowance;
      if (!l) {
        freeAllowance.push(null);
      } else {
        freeAllowance.push(l);
      }
      if (!m) {
        freeAllowance.push(null);
      } else {
        freeAllowance.push(m);
      }
      if (!n) {
        freeAllowance.push(null);
      } else {
        freeAllowance.push(n);
      }
      if (!o) {
        freeAllowance.push(null);
      } else {
        freeAllowance.push(o);
      }
      if (!p) {
        freeAllowance.push(null);
      } else {
        freeAllowance.push(p);
      }
      if (!q) {
        freeAllowance.push(null);
      } else {
        freeAllowance.push(q);
      }
      if (!r) {
        freeAllowance.push(null);
      } else {
        freeAllowance.push(r);
      }
      if (!s) {
        freeAllowance.push(null);
      } else {
        freeAllowance.push(s);
      }
      if (!t) {
        freeAllowance.push(null);
      } else {
        freeAllowance.push(t);
      }
      if (!u) {
        freeAllowance.push(null);
      } else {
        freeAllowance.push(u);
      }

      let overAllJWeight = 0;
      let jBags = 0;
      const freeWeight = 32;
      const allowanceObjet = Object.keys(req.body.freeAllowance);
      for (let k = 0; k < allowanceObjet.length; k++) {
        if (req.body.freeAllowance[allowanceObjet[k]]) {
          jBags++;
          overAllJWeight =
            overAllJWeight + req.body.freeAllowance[allowanceObjet[k]];
        }
      }

      newCollection.jBags.push(jBags);

      let additionalAllowance;
      additionalAllowance = jBags * freeWeight - overAllJWeight;

      let allowance = [46, 69, 92, 115, 138, 161, 184, 207, 230];
      // Un seul YBag : gratuit, 32 kg max étant inférieur à 2 franchises de 23 kg
      let weightExcess = 0;

      if (yBags === 2) {
        weightExcess = allowance[0] - overAllNonJWeight + additionalAllowance;
      } else if (yBags === 3) {
        weightExcess = allowance[1] - overAllNonJWeight + additionalAllowance;
      } else if (yBags === 4) {
        weightExcess = allowance[2] - overAllNonJWeight + additionalAllowance;
      } else if (yBags === 5) {
        weightExcess = allowance[3] - overAllNonJWeight + additionalAllowance;
      } else if (yBags === 6) {
        weightExcess = allowance[4] - overAllNonJWeight + additionalAllowance;
      } else if (yBags === 7) {
        weightExcess = allowance[5] - overAllNonJWeight + additionalAllowance;
      } else if (yBags === 8) {
        weightExcess = allowance[6] - overAllNonJWeight + additionalAllowance;
      } else if (yBags === 9) {
        weightExcess = allowance[7] - overAllNonJWeight + additionalAllowance;
      } else if (yBags === 10) {
        weightExcess = allowance[8] - overAllNonJWeight + additionalAllowance;
      }

      let priceParameters = [
        0, 60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 660, 720, 780, 840,
        900, 960, 1020, 1080, 1140, 1200, 1260, 1320, 1380, 1440, 1500, 1560,
        1620, 1680, 1740, 1800,
      ];

      let excessParameters = [
        0, -3, -6, -9, -12, -15, -18, -21, -24, -27, -30, -33, -36, -39, -42,
        -45, -48, -51, -54, -57, -60, -63, -66, -69, -72, -75, -78, -81, -84,
        -87, -90,
      ];

      let price = 0;

      if (weightExcess === excessParameters[0]) {
        price = priceParameters[0];
      } else if (
        weightExcess < excessParameters[0] &&
        weightExcess >= excessParameters[1] /*less than 9 kilos excess*/
      ) {
        price = priceParameters[1]; /*125*/
      } else if (
        weightExcess < excessParameters[1] &&
        weightExcess >= excessParameters[2] /*9 kilos excess+*/
      ) {
        price = priceParameters[2]; /*250*/
      } else if (
        weightExcess < excessParameters[2] &&
        weightExcess >= excessParameters[3] /*18 kilos excess+*/
      ) {
        price = priceParameters[3]; /*375*/
      } else if (
        weightExcess < excessParameters[3] &&
        weightExcess >= excessParameters[4] /*27 kilos excess+*/
      ) {
        price = priceParameters[4]; /*500*/
      } else if (
        weightExcess < excessParameters[4] &&
        weightExcess >= excessParameters[5] /*36 kilos excess+*/
      ) {
        price = priceParameters[5]; /*625*/
      } else if (
        weightExcess < excessParameters[5] &&
        weightExcess >= excessParameters[6] /*45 kilos excess+*/
      ) {
        price = priceParameters[6]; /*750*/
      } else if (
        weightExcess < excessParameters[6] &&
        weightExcess >= excessParameters[7] /*54 kilos excess+*/
      ) {
        price = priceParameters[7]; /*875*/
      } else if (
        weightExcess < excessParameters[7] &&
        weightExcess >= excessParameters[8] /*63 kilos excess+*/
      ) {
        price = priceParameters[8]; /*1000*/
      } else if (
        weightExcess < excessParameters[8] &&
        weightExcess >= excessParameters[9] /*72 kilos excess+*/
      ) {
        price = priceParameters[9]; /*1125*/
      } else if (
        weightExcess < excessParameters[9] &&
        weightExcess >= excessParameters[10] /*81 kilos excess+*/
      ) {
        price = priceParameters[10]; /*1250*/
      } else if (
        weightExcess < excessParameters[10] &&
        weightExcess >= excessParameters[11] /*81 kilos excess+*/
      ) {
        price = priceParameters[11]; /*1250*/
      } else if (
        weightExcess < excessParameters[11] &&
        weightExcess >= excessParameters[12] /*9 kilos excess+*/
      ) {
        price = priceParameters[12]; /*250*/
      } else if (
        weightExcess < excessParameters[12] &&
        weightExcess >= excessParameters[13] /*18 kilos excess+*/
      ) {
        price = priceParameters[13]; /*375*/
      } else if (
        weightExcess < excessParameters[13] &&
        weightExcess >= excessParameters[14] /*27 kilos excess+*/
      ) {
        price = priceParameters[14]; /*500*/
      } else if (
        weightExcess < excessParameters[14] &&
        weightExcess >= excessParameters[15] /*36 kilos excess+*/
      ) {
        price = priceParameters[15]; /*625*/
      } else if (
        weightExcess < excessParameters[15] &&
        weightExcess >= excessParameters[16] /*45 kilos excess+*/
      ) {
        price = priceParameters[16]; /*750*/
      } else if (
        weightExcess < excessParameters[16] &&
        weightExcess >= excessParameters[17] /*54 kilos excess+*/
      ) {
        price = priceParameters[17]; /*875*/
      } else if (
        weightExcess < excessParameters[17] &&
        weightExcess >= excessParameters[18] /*63 kilos excess+*/
      ) {
        price = priceParameters[18]; /*1000*/
      } else if (
        weightExcess < excessParameters[18] &&
        weightExcess >= excessParameters[19] /*72 kilos excess+*/
      ) {
        price = priceParameters[19]; /*1125*/
      } else if (
        weightExcess < excessParameters[19] &&
        weightExcess >= excessParameters[20] /*81 kilos excess+*/
      ) {
        price = priceParameters[20]; /*1250*/
      } else if (
        weightExcess < excessParameters[20] &&
        weightExcess >= excessParameters[21] /*81 kilos excess+*/
      ) {
        price = priceParameters[21]; /*1250*/
      } else if (
        weightExcess < excessParameters[21] &&
        weightExcess >= excessParameters[22] /*81 kilos excess+*/
      ) {
        price = priceParameters[22]; /*1250*/
      } else if (
        weightExcess < excessParameters[22] &&
        weightExcess >= excessParameters[23] /*81 kilos excess+*/
      ) {
        price = priceParameters[23]; /*1250*/
      } else if (
        weightExcess < excessParameters[23] &&
        weightExcess >= excessParameters[24] /*81 kilos excess+*/
      ) {
        price = priceParameters[24]; /*1250*/
      } else if (
        weightExcess < excessParameters[24] &&
        weightExcess >= excessParameters[25] /*81 kilos excess+*/
      ) {
        price = priceParameters[25]; /*1250*/
      } else if (
        weightExcess < excessParameters[25] &&
        weightExcess >= excessParameters[26] /*81 kilos excess+*/
      ) {
        price = priceParameters[26]; /*1250*/
      } else if (
        weightExcess < excessParameters[26] &&
        weightExcess >= excessParameters[27] /*81 kilos excess+*/
      ) {
        price = priceParameters[27]; /*1250*/
      } else if (
        weightExcess < excessParameters[27] &&
        weightExcess >= excessParameters[28] /*81 kilos excess+*/
      ) {
        price = priceParameters[28]; /*1250*/
      } else if (
        weightExcess < excessParameters[28] &&
        weightExcess >= excessParameters[29] /*81 kilos excess+*/
      ) {
        price = priceParameters[29]; /*1250*/
      } else if (
        weightExcess < excessParameters[29] &&
        weightExcess >= excessParameters[30] /*81 kilos excess+*/
      ) {
        price = priceParameters[30]; /*1250*/
      } else if (weightExcess < excessParameters[30] /*90 kilos excess+*/) {
        return res.status(201).json("unauthorized");
      }

      // let priceParameters = [
      //   0, 125, 250, 375, 500, 625, 750, 875, 1000, 1125, 1250,
      // ];
      // let excessParameters = [
      //   0, -9, -18, -27, -36, -45, -54, -63, -72, -81, -90,
      // ];
      // let price = 0;
      // if (weightExcess === excessParameters[0]) {
      //   price = priceParameters[0];
      // } else if (
      //   weightExcess < excessParameters[0] &&
      //   weightExcess >= excessParameters[1] /*less than 9 kilos excess*/
      // ) {
      //   price = priceParameters[1]; /*125*/
      // } else if (
      //   weightExcess < excessParameters[1] &&
      //   weightExcess >= excessParameters[2] /*9 kilos excess+*/
      // ) {
      //   price = priceParameters[2]; /*250*/
      // } else if (
      //   weightExcess < excessParameters[2] &&
      //   weightExcess >= excessParameters[3] /*18 kilos excess+*/
      // ) {
      //   price = priceParameters[3]; /*375*/
      // } else if (
      //   weightExcess < excessParameters[3] &&
      //   weightExcess >= excessParameters[4] /*27 kilos excess+*/
      // ) {
      //   price = priceParameters[4]; /*500*/
      // } else if (
      //   weightExcess < excessParameters[4] &&
      //   weightExcess >= excessParameters[5] /*36 kilos excess+*/
      // ) {
      //   price = priceParameters[5]; /*625*/
      // } else if (
      //   weightExcess < excessParameters[5] &&
      //   weightExcess >= excessParameters[6] /*45 kilos excess+*/
      // ) {
      //   price = priceParameters[6]; /*750*/
      // } else if (
      //   weightExcess < excessParameters[6] &&
      //   weightExcess >= excessParameters[7] /*54 kilos excess+*/
      // ) {
      //   price = priceParameters[7]; /*875*/
      // } else if (
      //   weightExcess < excessParameters[7] &&
      //   weightExcess >= excessParameters[8] /*63 kilos excess+*/
      // ) {
      //   price = priceParameters[8]; /*1000*/
      // } else if (
      //   weightExcess < excessParameters[8] &&
      //   weightExcess >= excessParameters[9] /*72 kilos excess+*/
      // ) {
      //   price = priceParameters[9]; /*1125*/
      // } else if (
      //   weightExcess < excessParameters[9] &&
      //   weightExcess >= excessParameters[10] /*81 kilos excess+*/
      // ) {
      //   price = priceParameters[10]; /*1250*/
      // } else if (weightExcess < excessParameters[10] /*90 kilos excess+*/) {
      //   console.log("unauthorized");
      // }

      newCollection.price.push(price);

      if (weightExcess <= 0) {
        weightExcess = weightExcess * -1;
        newCollection.weightExcess.push(`${weightExcess} kg`);
      } else {
        newCollection.weightExcess.push(`${weightExcess} kg available`);
      }
      // console.log(weightExcess);

      await newCollection.save();

      return res.status(201).json(newCollection);
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: error.message });
    }
  }
);

module.exports = router;
