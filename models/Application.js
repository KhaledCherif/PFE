const mongoose = require("mongoose");
const { Schema } = mongoose;

const applicationSchema = new Schema(
    {
        jobOffer: {
            type: Schema.Types.ObjectId,
            ref: "JobOffer",
            required: true,
        },
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        nationality: { type: String },
        birthDate: { type: Date },
        birthPlace: { type: String },
        CIN: { type: String },
        CINplace: { type: String },
        CINdate: { type: Date },
        address: { type: String },
        zipcode: { type: String },
        email: { type: String, required: true },
        phoneNumber1: { type: String },
        phoneNumber2: { type: String },
        militaryStatus: { type: Boolean },
        militaryDate: { type: Date },
        drivingLicenseType: { type: String },
        situationFamiliale: {
            type: String,
            enum: ["Celibataire", "Fiancé", "Marié", "Divorcé", "Veuf"],
        },
        fatherName: { type: String },
        fatherJob: { type: String },
        motherName: { type: String },
        motherJob: { type: String },
        partnersJob: { type: String },
        partnersEmployee: { type: String },
        urgencyFullName: { type: String },
        urgencyStatus: { type: String },
        urgencyPhoneNumber: { type: String },
        enseignement: { type: Boolean },
        enseignementLequel: { type: String },
        Q1: { type: String },
        Q2: { type: String },
        Q3: { type: String },
        Q4: { type: String },
        Q5: { type: String },
        Q6: { type: String },
        Q7: { type: String },
        Q8: { type: String },
        smoking: {
            type: String,
            enum: ["Beaucoup", "Occasionnellement", "Pas du tout"],
        },

        word: {
            type: String,
            enum: ["Basique", "Bonne", "Excellente"],
        },
        excel: {
            type: String,
            enum: ["Basique", "Bonne", "Excellente"],
        },
        powerPoint: {
            type: String,
            enum: ["Basique", "Bonne", "Excellente"],
        },
        arabe: {
            type: String,
            enum: ["Basique", "Bonne", "Excellente"],
        },
        francais: {
            type: String,
            enum: ["Basique", "Bonne", "Excellente"],
        },
        anglais: {
            type: String,
            enum: ["Basique", "Bonne", "Excellente"],
        },

        dateInterview: { type: Date },

        status: { type: String },

        motivationLettre: { type: String },

        score1: { type: Schema.Types.ObjectId, ref: "Score" },
        score2: { type: Schema.Types.ObjectId, ref: "Score" },
        moyenne: { type: Number },

        stages: [{ type: Schema.Types.ObjectId, ref: "Stage" }],
        formations: [{ type: Schema.Types.ObjectId, ref: "Formation" }],
        children: [{ type: Schema.Types.ObjectId, ref: "Child" }],
        experiences: [{ type: Schema.Types.ObjectId, ref: "Experience" }],
    },
    { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);
module.exports = Application;
