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
        nationality: { type: String, required: true },
        birthDate: { type: Date, required: true },
        birthPlace: { type: String, required: true },
        CIN: { type: String, required: true },
        CINplace: { type: String },
        CINdate: { type: Date },
        address: { type: String, required: true },
        zipcode: { type: String, required: true },
        email: { type: String, required: true },
        phoneNumber1: { type: String, required: true },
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
        urgencyFullName: { type: String, required: true },
        urgencyStatus: { type: String },
        urgencyPhoneNumber: { type: String, required: true },
        children: [{ type: Schema.Types.ObjectId, ref: "Child" }],
        formations: [{ type: Schema.Types.ObjectId, ref: "Formation" }],
        enseignement: { type: Boolean },
        enseignementLequel: { type: String },
        stages: [{ type: Schema.Types.ObjectId, ref: "Stage" }],
        experiences: [{ type: Schema.Types.ObjectId, ref: "Experience" }],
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
        score1: { type: Schema.Types.ObjectId, ref: "Score" },
        score2: { type: Schema.Types.ObjectId, ref: "Score" },
        moyenne: { type: Number },
    },
    { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);
module.exports = Application;
