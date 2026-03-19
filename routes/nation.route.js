const express = require("express");
const db = require("../models");
const bcrypt = require("bcrypt");
const { generateAccessToken } = require("../middleware/jwt");
const { verifyCookieToken } = require("../middleware/auth.middleware");
const ApiRouter = express.Router();

// method GET se luon luon de tren dau truoc post, put, delete

ApiRouter.use(verifyCookieToken);

// --------------- REST API CRUD Management ---------------
// --ENDPOINT EXAMPLE--
// get all
ApiRouter.get("/", async (req, res, next) => {
  try {
    const getAllNations = await db.nations.find();
    return res.status(200).json({
      status: "success",
      message: "Get all nations successfully",
      data: getAllNations,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// detail
ApiRouter.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const getNation = await db.nations.findById(id);
    if (!getNation) {
      return res.status(404).json({
        status: "error",
        message: "Nation not found",
      });
    }
    return res.status(200).json({
      status: "success",
      message: "Get nation successfully",
      data: getNation,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// create
ApiRouter.post("/", async (req, res, next) => {
    const { nationName, population } = req.body;
  try {
    const newNation = await db.nations.create({
      nationName: nationName,
      population: population,
    });
    return res.status(201).json({
      status: "success",
      message: "Create nation successfully",
      data: newNation,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// update
ApiRouter.put("/:id", async (req, res, next) => {
  const { id } = req.params;
  const { nationName, population } = req.body;
  try {
    
    const updateNation = await db.nations.findByIdAndUpdate(
      id,
      { nationName: nationName, population: population },
      { new: true }
    );
    if (!updateNation) {
      return res.status(404).json({
        status: "error",
        message: "Nation not found",
      });
    }
    return res.status(200).json({
      status: "success",
      message: "Update nation successfully",
      data: updateNation,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

ApiRouter.delete("/:id", async (req, res, next) => {
    const { id } = req.params;
  try {
    const checkNationWithFood = await db.foods.findOne({ nation: id });
    if(checkNationWithFood){
        return res.status(400).json({
            status: "error",
            message: "Cannot delete nation with associated food",
        });
    }
    return await db.nations.findByIdAndDelete(id)
      ? res.status(200).json({
          status: "success",
          message: "Delete nation successfully",
        })
      : res.status(404).json({
          status: "error",
          message: "Nation not found",
        });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// --------------- ENDPOINT REST API CRUD Management ---------------
module.exports = ApiRouter;
