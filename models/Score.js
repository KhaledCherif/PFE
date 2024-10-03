const mongoose = require("mongoose");
const { Schema } = mongoose;

const scoreSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    skills: { type: String },
    skillsRemarque: { type: String },
    knowledge: { type: String },
    knowledgeRemarque: { type: String },
    trainingDiplomas: { type: String },
    trainingDiplomasRemarque: { type: String },
    expertise: { type: String },
    expertiseRemarque: { type: String },
    talents: { type: String },
    talentsRemarque: { type: String },
    professionalNetwork: { type: String },
    professionalNetworkRemarque: { type: String },
    experiences: { type: String },
    experiencesRemarque: { type: String },
    projects: { type: String },
    projectsRemarque: { type: String },
    humanQualities: { type: String },
    humanQualitiesRemarque: { type: String },
    salaryPresentation: { type: String },
    salaryPresentationRemarque: { type: String },
    generalPresentation: { type: String },
    generalPresentationRemarque: { type: String },
    capacity: { type: String },
    capacityRemarque: { type: String },
  },
  { timestamps: true }
);

const Score = mongoose.model("Score", scoreSchema);
module.exports = Score;
