const mongoose = require("mongoose");
const { Schema } = mongoose;

const formationSchema = new Schema(
  {
    etablissement: { type: String, required: true },
    diploma: { type: String, required: true },
    graduationYear: { type: Number, required: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

const Formation = mongoose.model("Formation", formationSchema);
module.exports = Formation;
