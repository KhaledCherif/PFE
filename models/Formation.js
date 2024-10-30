const mongoose = require("mongoose");
const { Schema } = mongoose;

const formationSchema = new Schema(
    {
        etablissement: { type: String },
        diploma: { type: String },
        graduationYear: { type: Number },
    },
    { timestamps: true }
);

const Formation = mongoose.model("Formation", formationSchema);
module.exports = Formation;
