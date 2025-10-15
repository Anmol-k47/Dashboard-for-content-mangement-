const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const tvSchema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  overview: { type: String, required: true },
  poster_path: { type: String, required: true },
  streamfrom: { type: String, required: true, unique: true },

});

module.exports = mongoose.model("tvs", tvSchema);
