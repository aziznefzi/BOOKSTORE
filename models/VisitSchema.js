const mongoose = require("mongoose");

const VisitSchema = new mongoose.Schema({
  key: {
    type: String,
    default: "site_visits",
    unique: true
  },
  count: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("Visit", VisitSchema);
