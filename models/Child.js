const mongoose = require("mongoose");
const { Schema } = mongoose;

const childSchema = new Schema(
    {
        date: { type: Date, required: true },
        place: { type: String, required: true },
        school: { type: String },
    },
    { timestamps: true }
);

const Child = mongoose.model("Child", childSchema);
module.exports = Child;
