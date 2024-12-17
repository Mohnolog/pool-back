const express = require("express");
const router = express.Router();
const isAuthentificated = require("../middlewares/isAuthentificated");
const tolerance = require("../tools/tolerance");

const User = require("../models/User");
const Collection = require("../models/Collection");

router.put(
  "/excess/update/:id",
  tolerance,
  isAuthentificated,
  async (req, res) => {
    try {
      const { a, b, c, d, e, f, g, h, i, j } = req.body.weight;
      const collectionToUpdate = await Collection.findById(req.params.id);

      const weightDB = collectionToUpdate.weight;

      if (weightDB[0]) {
        if (a) {
          weightDB[0] = a;
        } else {
          weightDB[0] = weightDB[0];
        }
      } else {
        if (a) {
          weightDB[0] = a;
        } else {
          null;
        }
      }

      if (weightDB[1]) {
        if (b) {
          weightDB[1] = b;
        } else {
          weightDB[1] = weightDB[1];
        }
      } else {
        if (b) {
          weightDB[1] = b;
        } else {
          null;
        }
      }

      if (weightDB[2]) {
        if (c) {
          weightDB[2] = c;
        } else {
          weightDB[2] = weightDB[2];
        }
      } else {
        if (c) {
          weightDB[2] = c;
        } else {
          null;
        }
      }

      if (weightDB[3]) {
        if (d) {
          weightDB[3] = d;
        } else {
          weightDB[3] = weightDB[3];
        }
      } else {
        if (d) {
          weightDB[3] = d;
        } else {
          null;
        }
      }

      if (weightDB[4]) {
        if (e) {
          weightDB[4] = e;
        } else {
          weightDB[4] = weightDB[4];
        }
      } else {
        if (e) {
          weightDB[4] = e;
        } else {
          null;
        }
      }

      if (weightDB[5]) {
        if (f) {
          weightDB[5] = f;
        } else {
          weightDB[5] = weightDB[5];
        }
      } else {
        if (f) {
          weightDB[5] = f;
        } else {
          null;
        }
      }

      if (weightDB[6]) {
        if (g) {
          weightDB[6] = g;
        } else {
          weightDB[6] = weightDB[6];
        }
      } else {
        if (g) {
          weightDB[6] = g;
        } else {
          null;
        }
      }

      if (weightDB[7]) {
        if (h) {
          weightDB[7] = h;
        } else {
          weightDB[7] = weightDB[7];
        }
      } else {
        if (h) {
          weightDB[7] = h;
        } else {
          null;
        }
      }

      if (weightDB[8]) {
        if (i) {
          weightDB[8] = i;
        } else {
          weightDB[8] = weightDB[8];
        }
      } else {
        if (i) {
          weightDB[8] = i;
        } else {
          null;
        }
      }

      if (weightDB[9]) {
        if (j) {
          weightDB[9] = j;
        } else {
          weightDB[9] = weightDB[9];
        }
      } else {
        if (j) {
          weightDB[9] = j;
        } else {
          null;
        }
      }

      collectionToUpdate.markModified("weight");

      let yBags = 0;
      let overAllNonJWeight = 0;

      for (let w = 0; w < weightDB.length; w++) {
        if (weightDB[w]) {
          yBags++;
          overAllNonJWeight = overAllNonJWeight + collectionToUpdate.weight[w];
        }
      }

      await collectionToUpdate.yBags.pop(yBags);
      collectionToUpdate.yBags.push(yBags);

      const freeAllowanceDB = collectionToUpdate.freeAllowance;
      const { l, m, n, o, p, q, r, s, t, u } = req.body.freeAllowance;

      // const allowanceObjet = Object.keys(req.body.freeAllowance);

      // for (let k = 0; k < freeAllowanceDB.length; k++) {
      //   for (let v = 0; v < allowanceObjet.length; v++) {
      //     if (freeAllowanceDB[k]) {
      //       if (allowanceObjet[v]) {
      //         freeAllowanceDB[k] = allowanceObjet[v];
      //       } else {
      //         freeAllowanceDB[k] = freeAllowanceDB[k];
      //       }
      //     } else {
      //       if (allowanceObjet[v]) {
      //         freeAllowanceDB[k] = allowanceObjet[v];
      //       } else {
      //         freeAllowanceDB[k] = null;
      //       }
      //     }
      //   }
      // }

      if (freeAllowanceDB[0] !== null) {
        if (l) {
          freeAllowanceDB[0] = l;
        } else if (l === 0) {
          freeAllowanceDB[0] = 0;
        } else {
          freeAllowanceDB[0] = freeAllowanceDB[0];
        }
      } else {
        if (l) {
          freeAllowanceDB[0] = l;
        } else if (l === 0) {
          freeAllowanceDB[0] = 0;
        } else {
          null;
        }
      }

      if (freeAllowanceDB[1] !== null) {
        if (m) {
          freeAllowanceDB[1] = m;
        } else if (m === 0) {
          freeAllowanceDB[1] = 0;
        } else {
          freeAllowanceDB[1] = freeAllowanceDB[1];
        }
      } else {
        if (m) {
          freeAllowanceDB[1] = m;
        } else if (m === 0) {
          freeAllowanceDB[1] = 0;
        } else {
          null;
        }
      }

      if (freeAllowanceDB[2] !== null) {
        if (n) {
          freeAllowanceDB[2] = n;
        } else if (n === 0) {
          freeAllowanceDB[2] = 0;
        } else {
          freeAllowanceDB[2] = freeAllowanceDB[2];
        }
      } else {
        if (n) {
          freeAllowanceDB[2] = n;
        } else if (n === 0) {
          freeAllowanceDB[2] = 0;
        } else {
          null;
        }
      }

      if (freeAllowanceDB[3] !== null) {
        if (o) {
          freeAllowanceDB[3] = o;
        } else if (o === 0) {
          freeAllowanceDB[3] = 0;
        } else {
          freeAllowanceDB[3] = freeAllowanceDB[3];
        }
      } else {
        if (o) {
          freeAllowanceDB[3] = o;
        } else if (o === 0) {
          freeAllowanceDB[3] = 0;
        } else {
          null;
        }
      }

      if (freeAllowanceDB[4] !== null) {
        if (p) {
          freeAllowanceDB[4] = p;
        } else if (p === 0) {
          freeAllowanceDB[4] = 0;
        } else {
          freeAllowanceDB[4] = freeAllowanceDB[4];
        }
      } else {
        if (p) {
          freeAllowanceDB[4] = p;
        } else if (p === 0) {
          freeAllowanceDB[4] = 0;
        } else {
          null;
        }
      }

      if (freeAllowanceDB[5] !== null) {
        if (q) {
          freeAllowanceDB[5] = q;
        } else if (q === 0) {
          freeAllowanceDB[5] = 0;
        } else {
          freeAllowanceDB[5] = freeAllowanceDB[5];
        }
      } else {
        if (q) {
          freeAllowanceDB[5] = q;
        } else if (q === 0) {
          freeAllowanceDB[5] = 0;
        } else {
          null;
        }
      }

      if (freeAllowanceDB[6] !== null) {
        if (r) {
          freeAllowanceDB[6] = r;
        } else if (r === 0) {
          freeAllowanceDB[6] = 0;
        } else {
          freeAllowanceDB[6] = freeAllowanceDB[6];
        }
      } else {
        if (r) {
          freeAllowanceDB[6] = r;
        } else if (r === 0) {
          freeAllowanceDB[6] = 0;
        } else {
          null;
        }
      }

      if (freeAllowanceDB[7] !== null) {
        if (s) {
          freeAllowanceDB[7] = s;
        } else if (s === 0) {
          freeAllowanceDB[7] = 0;
        } else {
          freeAllowanceDB[7] = freeAllowanceDB[7];
        }
      } else {
        if (s) {
          freeAllowanceDB[7] = s;
        } else if (s === 0) {
          freeAllowanceDB[7] = 0;
        } else {
          null;
        }
      }

      if (freeAllowanceDB[8] !== null) {
        if (t) {
          freeAllowanceDB[8] = t;
        } else if (t === 0) {
          freeAllowanceDB[8] = 0;
        } else {
          freeAllowanceDB[8] = freeAllowanceDB[8];
        }
      } else {
        if (t) {
          freeAllowanceDB[8] = t;
        } else if (t === 0) {
          freeAllowanceDB[8] = 0;
        } else {
          null;
        }
      }

      if (freeAllowanceDB[9] !== null) {
        if (u) {
          freeAllowanceDB[9] = u;
        } else if (u === 0) {
          freeAllowanceDB[9] = 0;
        } else {
          freeAllowanceDB[9] = freeAllowanceDB[9];
        }
      } else {
        if (u) {
          freeAllowanceDB[9] = u;
        } else if (u === 0) {
          freeAllowanceDB[9] = 0;
        } else {
          null;
        }
      }

      collectionToUpdate.markModified("freeAllowance");

      let overAllJWeight = 0;
      let jBags = 0;
      const freeWeight = 32;

      for (let v = 0; v < freeAllowanceDB.length; v++) {
        if (
          freeAllowanceDB[v] >= 0 &&
          freeAllowanceDB[v] <= 32 &&
          freeAllowanceDB[v] !== null
        ) {
          jBags++;
          overAllJWeight = overAllJWeight + collectionToUpdate.freeAllowance[v];
        }
      }

      await collectionToUpdate.jBags.pop(jBags);
      collectionToUpdate.jBags.push(jBags);

      let additionalAllowance;
      additionalAllowance = jBags * freeWeight - overAllJWeight;
      // console.log(additionalAllowance);

      let allowance = [46, 69, 92, 115, 138, 161, 184, 207, 230];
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
      //   return res.status(201).json("unauthorized");
      // }

      await collectionToUpdate.price.pop(price);
      collectionToUpdate.price.push(price);

      if (weightExcess <= 0) {
        weightExcess = weightExcess * -1;
        await collectionToUpdate.weightExcess.pop(weightExcess);
        collectionToUpdate.weightExcess.push(`${weightExcess} kg`);
      } else {
        await collectionToUpdate.weightExcess.pop(weightExcess);
        collectionToUpdate.weightExcess.push(`${weightExcess} kg available`);
      }

      await collectionToUpdate.save();

      return res.status(201).json(collectionToUpdate);
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: error.message });
    }
  }
);

module.exports = router;
