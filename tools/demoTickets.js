// Tickets d'exemple du compte de démonstration
const EXAMPLES = [
  { weight: [28, 25], freeAllowance: [30], excess: "5 kg", price: 120 },
  { weight: [32, 32], freeAllowance: [], excess: "18 kg", price: 360 },
  { weight: [20, 18], freeAllowance: [], excess: "8 kg available", price: 0 },
];

// Chaque ticket enregistre 10 emplacements par catégorie de bagage
const fillSlots = (weights) =>
  Array.from({ length: 10 }, (_, index) => weights[index] ?? null);

const demoTickets = (owner) =>
  EXAMPLES.map(({ weight, freeAllowance, excess, price }) => ({
    weight: fillSlots(weight),
    yBags: [weight.length],
    freeAllowance: fillSlots(freeAllowance),
    jBags: [freeAllowance.length],
    weightExcess: [excess],
    price: [price],
    date: new Date().toLocaleString("fr-FR"),
    owner,
  }));

module.exports = demoTickets;
