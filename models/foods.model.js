const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Define schema
const foodsSchema = new Schema({
    foodName:{
        type: String,
        required: true,
        unique: true,
    },
    foodsDescription:{
        type: String,
        required: true,
    },
    imgageUrl:{
        type: String,
        required: true,
    },
    calories:{
        type: Number,
        required: true,
        min: 700,
        max: 1500,
    },
    rating:{
        type: Number,
        required: true,
        min: 1,
        max: 5,
    },
    isVagetarian:{
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});

const foods = mongoose.model("Foods", foodsSchema, "foods");

module.exports = foods;
