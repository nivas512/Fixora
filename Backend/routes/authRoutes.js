const express = require("express")
const router = express.Router();

const {registerUser, loginuser} = require("../controller/authcontroller");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register",registerUser);
router.post("/login",loginuser);


module.exports = router;