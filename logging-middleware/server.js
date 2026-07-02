require("dotenv").config();
const express = require("express");
const cors = require("cors");
const logRoutes = require("./routes/logRoutes");
const app = express();
app.use(cors());
app.use(express.json());
app.use("/logs", logRoutes);
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Logging Middleware Running Successfully"
    });
});
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Logging Middleware Running on Port ${PORT}`);
});