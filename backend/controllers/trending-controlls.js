const HttpError = require("../models/http-error");
let Trending = require("../models/trendings.js");
const axios = require("axios");
const { validationResult } = require("express-validator");
const mongoose = require("mongoose");

const getTrendingData = async (req, res, next) => {
  try {
    const trendingItems = await Trending.find().sort({
      createdAt: -1,
      _id: -1,
    });
    res.status(200).json({ trending: trendingItems });
  } catch (error) {
    console.error("Error fetching trending items:", error);
    res
      .status(500)
      .json({ message: "Error fetching trending items", error: error.message });
  }
  // ...existing code...
}

  const addTrendingData = async (req, res, next) => {
    try {
      const trending = new Trending(req.body);
      await trending.save();
      res.status(201).json({ message: "Trending item added", trending });
    } catch (error) {
      console.error("Error adding trending item:", error);
      res
        .status(500)
        .json({ message: "Error adding trending item", error: error.message });
    }
  };
  const deleteTrendingData = async (req, res, next) => {
    const id = req.body._id || req.params.id;
    try {
      const deleted = await Trending.findByIdAndDelete(id);
      if (!deleted) {
        return res.status(404).json({ message: "Trending item not found" });
      }
      res.status(200).json({ message: "Trending item deleted" });
    } catch (error) {
      console.error("Error deleting trending item:", error);
      res
        .status(500)
        .json({
          message: "Error deleting trending item",
          error: error.message,
        });
    }
  };

  const updateTrendingData = async (req, res, next) => {
    const id = req.body._id || req.params.id;
    try {
      const updated = await Trending.findByIdAndUpdate(id, req.body, {
        new: true,
      });
      if (!updated) {
        return res.status(404).json({ message: "Trending item not found" });
      }
      res
        .status(200)
        .json({ message: "Trending item updated", trending: updated });
    } catch (error) {
      console.error("Error updating trending item:", error);
      res
        .status(500)
        .json({
          message: "Error updating trending item",
          error: error.message,
        });
    }
  };

exports.getTrendingData = getTrendingData;
exports.addTrendingData = addTrendingData;
exports.deleteTrendingData = deleteTrendingData;
exports.updateTrendingData = updateTrendingData;
