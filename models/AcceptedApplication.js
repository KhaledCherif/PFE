const mongoose = require("mongoose");
const { Schema } = mongoose;

const acceptedApplicationSchema = new Schema(
    {
        title: { type: String, required: true },
        applications: [{ type: Schema.Types.ObjectId, ref: "Application" }],
        tag: {
            type: String,
            default: "",
        },
    },
    { timestamps: true }
);

const AcceptedApplication = mongoose.model(
    "AcceptedApplication",
    acceptedApplicationSchema
);
module.exports = AcceptedApplication;
