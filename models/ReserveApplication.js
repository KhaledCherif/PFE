const mongoose = require("mongoose");
const { Schema } = mongoose;

const reserveApplicationSchema = new Schema(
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

const ReserveApplication = mongoose.model(
    "ReserveApplication",
    reserveApplicationSchema
);
module.exports = ReserveApplication;
