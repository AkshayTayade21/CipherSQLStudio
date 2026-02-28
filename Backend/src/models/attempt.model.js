import mongoose from "mongoose";

const attemptSchema = new mongoose.Schema({
  assignmentId: {
    type: Number,
    required: true,
  },
  query: {
    type: String,
    required: true,
  },
  result: {
    type: Array,
    default: [],
  },
  error: {
    type: String,
    default: "",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Attempt = mongoose.model("Attempt", attemptSchema);

export default Attempt;