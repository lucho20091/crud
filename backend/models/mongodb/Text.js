const mongoose = require("mongoose");

const TextSchema = new mongoose.Schema(
  {
    text: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Text", TextSchema);
