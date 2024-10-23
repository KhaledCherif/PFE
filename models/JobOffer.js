const mongoose = require("mongoose");
const { Schema } = mongoose;

const jobOfferSchema = new Schema(
    {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        title: { type: String, required: true },
        numberOfPeopleWanted: { type: Number, required: true },
        applications: [{ type: Schema.Types.ObjectId, ref: "Application" }],
        tags: {
            type: [String],
            enum: ["IIT", "ISB", "ISA", "NAU"],
        },
        description: {
            type: String,
            required: true,
            default: "",
        },
        endDate: { type: Date, required: true },
    },
    { timestamps: true }
);

const JobOffer = mongoose.model("JobOffer", jobOfferSchema);
module.exports = JobOffer;
