const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB);
    console.log("mongodb connected");
  } catch (e) {
    console.log(e);
  }
};

module.exports = connectDB;
