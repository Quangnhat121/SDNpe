const mongoose = require("mongoose");
const Account = require("./account.model.js");
const Nations = require("./nations.model.js");
const Foods = require("./foods.model.js");
const Users = require("./users.model.js");
const db = {}

db.Account = Account;
db.nations = Nations;
db.foods = Foods;
db.users = Users;
module.exports = db;