const express = require("express");
const db = require("../models");
const bcrypt = require("bcrypt");
const { generateAccessToken } = require("../middleware/jwt");
const { verifyToken } = require("../middleware/auth.middleware");
const AuthRouter = express.Router();
// --------------- Authenticate user ---------------
// [POST] /api/customers/login
// Không lưu cookie dùm Frontend
// AuthRouter.post("/login", async (req, res, next) => {
//     try {
//         const { us, pw } = req.body;
//         console.log("Authen", us, pw);
//         const user = await db.user.findOne({ us: us });
//         console.log(user);
//         if (!user) {
//             return res.status(400).json({ message: 'Invalid username or password' });
//         }
//         const isPasswordMatched = await bcrypt.compare(pw, user.pw);
//         if (!isPasswordMatched) {
//             return res.status(400).json({ message: 'Invalid password' });
//         }
//         const accessToken = generateAccessToken(user._id);
//         return res.status(200).json({
//             token: accessToken
//         });
//     } catch (error) {
//         return res.status(500).json({ message: 'Internal server error', error: error.message });
//     }
// });

// Lưu cookie dùm Frontend
AuthRouter.post("/signin", async (req, res, next) => {
  const { name, key } = req.body;
  console.log("Authen", name, key);
  try {
    const user = await db.users.findOne({ name: name });
    console.log(user);
    if (!user) {
      return res.status(400).json({ message: "Invalid username or password" });
    }
    const isPasswordMatched = await bcrypt.compare(key, user.key);
    if (!isPasswordMatched) {
      return res.status(400).json({ message: "Invalid password" });
    }
    const accessToken = generateAccessToken(user._id);
    res.cookie("token", accessToken, {
      httpOnly: true,
      maxAge: 1 * 60 * 60 * 1000, // 1 hour
    });
    // console.log("Cookie set:", token);
    // return res.redirect('/views/resident');
    return res.status(200).json({
      status: "success",
      message: "Login successful",
      token: accessToken,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// [GET]
AuthRouter.get("/login", async (req, res, next) => {
  res.render("login.pug");
});
module.exports = AuthRouter;
