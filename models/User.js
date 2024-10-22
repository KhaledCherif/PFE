const mongoose = require("mongoose");
const { Schema } = mongoose;

const userSchema = new Schema(
    {
        name: { type: String, required: true },
        prename: { type: String, required: true },
        password: { type: String, required: true },
        email: { type: String, unique: true, required: true },
        date: { type: Date },
        adresse: { type: String },
        role: { type: String, enum: ["Admin", "User"], default: "User" },
        isActive: { type: Boolean, default: true },
        isChanged: { type: Boolean, default: false },
    },
    { timestamps: true }
);

const User = mongoose.model("User", userSchema);
module.exports = User;
