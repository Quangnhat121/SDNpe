const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Define schema
const usersSchema = new Schema(
  {
    name: {
        type: String,
        required: true,
    },
    key: {
        type: String,
        required: true,
  },
},{
    timestamps: true,
  },
);

const users = mongoose.model("Users", usersSchema, "users");

module.exports = users;
