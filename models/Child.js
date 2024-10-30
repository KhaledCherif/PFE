const mongoose = require("mongoose");
const { Schema } = mongoose;

const childSchema = new Schema(
    {
        date: { type: Date },
        place: { type: String },
        school: { type: String },
    },
    { timestamps: true }
);

const Child = mongoose.model("Child", childSchema);
module.exports = Child;
