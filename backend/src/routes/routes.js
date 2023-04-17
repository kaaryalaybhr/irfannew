const express = require("express");
const { login, createSignUp, updatelogin, deleteLogin, getLoginDetails, loginUser } = require("../controller/controller");
const  OTP1 = require ("../otps/otp");
const passport = require("passport");

const router = express.Router();

router.route("/").get(login);

router.route("/login").post(createSignUp);

router.route("/loginuser", passport.authenticate("local",{failureRedirect:"/loginuser"})).post(loginUser)

router.post('/otp', OTP1);

router.route("/login/:id").put(updatelogin).delete(deleteLogin).get(getLoginDetails);

module.exports = router