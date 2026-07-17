const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const prices = {
  1: [
    { dealer: "Tech World", price: 72000 },
    { dealer: "Digital Hub", price: 69999 },
    { dealer: "Smart Store", price: 73500 }
  ],
  2: [
    { dealer: "Tech World", price: 45000 },
    { dealer: "Digital Hub", price: 43999 },
    { dealer: "Smart Store", price: 46000 }
  ],
  3: [
    { dealer: "Tech World", price: 30000 },
    { dealer: "Digital Hub", price: 28999 },
    { dealer: "Smart Store", price: 31000 }
  ]
};

app.get("/", (req, res) => {
  res.json({ service: "Dealer Pricing Microservice", status: "running" });
});

app.get("/prices/:productId", (req, res) => {
  res.json(prices[req.params.productId] || []);
});

const port = process.env.PORT || 8080;
app.listen(port, "0.0.0.0", () => {
  console.log(`Dealer Pricing service running on port ${port}`);
});
