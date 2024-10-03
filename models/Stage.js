const mongoose = require("mongoose");
const { Schema } = mongoose;

const stageSchema = new Schema(
  {
    etablissemnt: { type: String, required: true },
    poste: { type: String, required: true },
    periode: { type: String, required: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

const Stage = mongoose.model("Stage", stageSchema);
module.exports = Stage;
