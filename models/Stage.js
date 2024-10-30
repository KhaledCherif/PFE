const mongoose = require("mongoose");
const { Schema } = mongoose;

const stageSchema = new Schema(
    {
        etablissemnt: { type: String },
        poste: { type: String },
        periode: { type: String },
    },
    { timestamps: true }
);

const Stage = mongoose.model("Stage", stageSchema);
module.exports = Stage;
