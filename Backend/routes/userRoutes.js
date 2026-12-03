const express = require("express")
const router = express.Router();

const {registerUser, loginUser, getusers} = require("../controller/usercontroller");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");


router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)

module.exports = router;