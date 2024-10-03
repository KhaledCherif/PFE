const mongoose = require("mongoose");
const { Schema } = mongoose;

const experienceSchema = new Schema(
  {
    societe: { type: String, required: true },
    poste: { type: String, required: true },
    missions: { type: String },
    duree: { type: String },
    contractType: {
      type: String,
      enum: ["CDI", "CDD", "Freelance", "Stage"],
      required: true,
    },
    salary: { type: Number },
    departure: { type: String },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

const Experience = mongoose.model("Experience", experienceSchema);
module.exports = Experience;
