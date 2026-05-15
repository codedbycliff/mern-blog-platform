const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  title: String,
  completed: {
    type: Boolean,
    default: false
  },
  userId: String
}, { timestamps: true });

module.exports = mongoose.model("Task", TaskSchema);