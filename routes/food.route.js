const express = require("express");
const db = require("../models");
const bcrypt = require("bcrypt");
const { generateAccessToken } = require("../middleware/jwt");
const { verifyCookieToken } = require("../middleware/auth.middleware");
const ApiRouterFood = express.Router();

// method GET se luon luon de tren dau truoc post, put, delete

ApiRouterFood.use(verifyCookieToken);

// --------------- REST API CRUD Management ---------------
// --ENDPOINT EXAMPLE--
// get all
ApiRouterFood.get("/", async (req, res, next) => {
  try {
    const getAllFoods = await db.foods.find();
    return res.status(200).json({
      status: "success",
      message: "Get all Foods successfully",
      data: getAllFoods,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// detail
ApiRouterFood.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const getFood = await db.Foods.findById(id);
    if (!getFood) {
      return res.status(404).json({
        status: "error",
        message: "Food not found",
      });
    }
    return res.status(200).json({
      status: "success",
      message: "Get Food successfully",
      data: getFood,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// create
ApiRouterFood.post("/", async (req, res, next) => {
  const {
    foodName,
    foodsDescription,
    imgageUrl,
    calories,
    rating,
    isVagetarian,
    nation,
  } = req.body;
  try {

    const checkNation = await db.nations.findById(nation);
    if (!checkNation) {
      return res.status(400).json({
        status: "error",
        message: "nation not found",
      });
    }

    const newFood = await db.Foods.create({
    foodName,
    foodsDescription,
    imgageUrl,
    calories,
    rating,
    isVagetarian,
    nation,
    });
    return res.status(201).json({
      status: "success",
      message: "Create Food successfully",
      data: newFood,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// update
ApiRouterFood.put("/:id", async (req, res, next) => {
 const { id } = req.params;
  const {
    foodName,
    foodsDescription,
    imgageUrl,
    calories,
    rating,
    isVagetarian,
    nation,
  } = req.body;
  try {
    const checkNation = await db.nations.findById(nation);
    if (!checkNation) {
      return res.status(400).json({
        status: "error",
        message: "nation not found",
      });
    }
    const updateFood = await db.Foods.findByIdAndUpdate(
      id,
      { foodName,
        foodsDescription,
        imgageUrl,
        calories,
        rating,
        isVagetarian,
        nation,  },
      { new: true },
    );
    if (!updateFood) {
      return res.status(404).json({
        status: "error",
        message: "Food not found",
      });
    }
    return res.status(200).json({
      status: "success",
      message: "Update Food successfully",
      data: updateFood,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

ApiRouterFood.delete("/:id", async (req, res, next) => {
  const { id } = req.params;
  try {
    const deleteFood = await db.Foods.findByIdAndDelete(id);
    if (!deleteFood) {
      return res.status(404).json({
        status: "error",
        message: "Food not found",
      });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});
ApiRouterFood.get("/page/food", async (req, res, next) => {
    res.render("foods.pug");
});
// --------------- ENDPOINT REST API CRUD Management ---------------
module.exports = ApiRouterFood;
