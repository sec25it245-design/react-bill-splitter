const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Bill Schema
const Bill = mongoose.model(
  "Bill",
  new mongoose.Schema(
    {
      bill: Number,
      tip: Number,
      people: Number,
      total: Number,
      perPerson: Number,
    },
    { timestamps: true },
  ),
);

// Home route
app.get("/", (req, res) => {
  res.send("Tip & Bill Split Calculator Backend Running!");
});

// Save bill
app.post("/api/bills", async (req, res) => {
  try {
    const bill = Number(req.body?.bill);
    const tip = Number(req.body?.tip);
    const people = Number(req.body?.people);

    if (!(bill > 0) || !(tip >= 0) || !Number.isInteger(people) || people < 1) {
      return res.status(400).json({
        error: "Invalid values",
      });
    }

    const total = bill + (bill * tip) / 100;

    const saved = await Bill.create({
      bill,
      tip,
      people,
      total,
      perPerson: total / people,
    });

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get bill history
app.get("/api/bills", async (req, res) => {
  try {
    const bills = await Bill.find().sort({ createdAt: -1 });
    res.json(bills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete bill
app.delete("/api/bills/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        error: "Invalid id",
      });
    }

    await Bill.findByIdAndDelete(req.params.id);

    res.json({ message: "Bill deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Connect MongoDB Atlas
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Atlas connected!");

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Database connection error:", err.message);
  });
