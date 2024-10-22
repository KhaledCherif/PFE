const mongoose = require("mongoose");
const { Schema } = mongoose;

const scoreSchema = new Schema(
    {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        skills: { type: Number },
        skillsRemarque: { type: String },
        knowledge: { type: Number },
        knowledgeRemarque: { type: String },
        trainingDiplomas: { type: Number },
        trainingDiplomasRemarque: { type: String },
        expertise: { type: Number },
        expertiseRemarque: { type: String },
        talents: { type: Number },
        talentsRemarque: { type: String },
        professionalNetwork: { type: Number },
        professionalNetworkRemarque: { type: String },
        experiences: { type: Number },
        experiencesRemarque: { type: String },
        projects: { type: Number },
        projectsRemarque: { type: String },
        humanQualities: { type: Number },
        humanQualitiesRemarque: { type: String },
        salaryPresentation: { type: Number },
        salaryPresentationRemarque: { type: String },
        generalPresentation: { type: Number },
        generalPresentationRemarque: { type: String },
        capacity: { type: Number },
        capacityRemarque: { type: String },
    },
    { timestamps: true }
);

const Score = mongoose.model("Score", scoreSchema);
module.exports = Score;
