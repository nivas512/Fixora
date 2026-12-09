const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");


const userRoutes = require("./routes/userRoutes");
const authRoutes=require("./routes/authRoutes")


const error = require("./middleware/errorhandlingmiddleware");
const limiter =require("./middleware/ratelimitmiddleware")
const app = express();

connectDB();

const allowedorigins = ["http://localhost:5174","https://fixora-tau-ochre.vercel.app"];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin ) {
            return callback(null, true);
        }
        if( allowedorigins.includes(origin)){
            callback(null,true);
        }
        else {
            return callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));
app.use(express.json());

app.use("/api/users",limiter,userRoutes);
app.use("/api/auth",limiter,authRoutes);

app.use(error);

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
