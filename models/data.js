const mongoose = require("mongoose");

const dataSchema = mongoose.Schema({
  title: String,
  details   : String,
});

module.exports = mongoose.model("data", dataSchema);
