const express = require("express");
const { login, createSignUp, updatelogin, deleteLogin, getLoginDetails } = require("../controller/controller");

const router = express.Router();

router.route("/").get(login);


router.route("/login").post(createSignUp);

router.route("/login/:id").put(updatelogin).delete(deleteLogin).get(getLoginDetails);


module.exports = router