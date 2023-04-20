const express = require("express");
const { login, createSignUp, updatelogin, deleteLogin, getLoginDetails, loginUser,logout } = require("../controller/controller");
const  OTP1 = require ("../otps/otp");
const {Reset,UpdatePassword} = require("../otps/ResetPass");
const passport = require("passport");
const { isAuthentication, authorizeRoles } = require("../middleware/auth");

const router = express.Router();
// agr aapko authentication lgani hai toh sirf {isAuthentication} esse lgake uske aage {.} ye lga do bs
router.route("/").get(login);

router.route("/login").post(createSignUp);

router.route("/loginuser", passport.authenticate("local",{failureRedirect:"/loginuser"})).post(loginUser)

router.route("/logout").get(logout);


router.post('/otp', OTP1);

router.post('/ResetPass', Reset);

router.put('/Password', UpdatePassword);


router.route("/login/:id").put(isAuthentication,updatelogin).delete(isAuthentication,authorizeRoles("Admin") , deleteLogin).get(getLoginDetails);

module.exports = router