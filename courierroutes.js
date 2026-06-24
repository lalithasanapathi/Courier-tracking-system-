const express = require("express");
const router = express.Router();

const Courier = require("../models/courier");

// CREATE courier
router.post("/", async (req, res) => {
  try {
    const courier = new Courier(req.body);
    const saved = await courier.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET all couriers
router.get("/", async (req, res) => {
  try {
    const couriers = await Courier.find();
    res.json(couriers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET courier by tracking ID
router.get("/:trackingId", async (req, res) => {
  try {
    const courier = await Courier.findOne({
      trackingId: req.params.trackingId,
    });

    if (!courier) {
      return res.status(404).json({ message: "Courier not found" });
    }

    res.json(courier);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE courier status
router.put("/:trackingId", async (req, res) => {
  try {
    const updated = await Courier.findOneAndUpdate(
      { trackingId: req.params.trackingId },
      { status: req.body.status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Courier not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE courier
router.delete("/:trackingId", async (req, res) => {
  try {
    const deleted = await Courier.findOneAndDelete({
      trackingId: req.params.trackingId,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Courier not found" });
    }

    res.json({ message: "Courier deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;