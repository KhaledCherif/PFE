const mongoose = require("mongoose");
const { Schema } = mongoose;

const competenceSchema = new Schema(
  {
    outilInfWord: { type: String, enum: ["Basique", "Bonne", "Excellente"] },
    outilInExcel: { type: String, enum: ["Basique", "Bonne", "Excellente"] },
    outilInPP: { type: String, enum: ["Basique", "Bonne", "Excellente"] },
    langAr: { type: String, enum: ["Basique", "Bonne", "Excellente"] },
    langFr: { type: String, enum: ["Basique", "Bonne", "Excellente"] },
    langAng: { type: String, enum: ["Basique", "Bonne", "Excellente"] },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

const Competence = mongoose.model("Competence", competenceSchema);
module.exports = Competence;
