const mongoose = require("mongoose");
const { Schema } = mongoose;

const experienceSchema = new Schema(
    {
        societe: { type: String },
        poste: { type: String },
        missions: { type: String },
        duree: { type: String },
        contractType: {
            type: String,
            enum: ["CDI", "CDD", "Freelance", "Stage"],
        },
        salary: { type: Number },
        departure: { type: String },
    },
    { timestamps: true }
);

const Experience = mongoose.model("Experience", experienceSchema);
module.exports = Experience;
