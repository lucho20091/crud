require("dotenv").config();
const express = require("express");
const connectDB = require("./config/mongodb/db");
const cors = require("cors");
// connecting to mongodb database
connectDB();
// initialize express app
const app = express();
// middleware enabling cors
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// api routes
app.use("/mongodb", require("./routes/mongodb/crud"));
// starting server
app.listen(process.env.PORT, () => {
  console.log(`server is running on port ${process.env.PORT}`);
});
