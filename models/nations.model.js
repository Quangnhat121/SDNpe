const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Define schema
const nationsSchema = new Schema({
    nationName:{
        type: String,
        required: true,
        unique: true,
    },
    continent:{
        type: String,
        required: true,
    },
}, {
    timestamps: true,
});

const Nation = mongoose.model("Nations", nationsSchema, "nations");

module.exports = Nation;
