const Application = require("../models/Application");
const Stage = require("../models/Stage");
const Formation = require("../models/Formation");
const Child = require("../models/Child");
const Experience = require("../models/Experience");
const Score = require("../models/Score");
const AcceptedApplication = require("../models/AcceptedApplication");
const JobOffer = require("../models/JobOffer");

const nodemailer = require("nodemailer");
const sendEmail = require("../utils/sendEmail");

const createInitialApplication = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            email,
            phoneNumber1,
            jobOffer,
            motivationLettre,
        } = req.body;

        // Create a new Application object
        const newApplication = new Application({
            firstName,
            lastName,
            email,
            phoneNumber1,
            jobOffer,
            motivationLettre,
        });

        newApplication.status = "Pending";

        // Save the application to the database
        await newApplication.save();
        res.status(201).json(newApplication);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Complete a new application
const completeApplication = async (req, res) => {
    const { stages, formations, children, experiences, ...applicationData } =
        req.body;

    const { id } = req.params;

    try {
        // Find the application
        let application = await Application.findById(id);

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        // Stages
        let stageIds = [];
        if (stages && stages.length > 0) {
            const stageDocs = await Stage.insertMany(stages);
            stageIds = stageDocs.map((stage) => stage._id);
        }

        // Formations
        let formationIds = [];
        if (formations && formations.length > 0) {
            const formationDocs = await Formation.insertMany(formations);
            formationIds = formationDocs.map((formation) => formation._id);
        }

        // Children
        let childIds = [];
        if (children && children.length > 0) {
            const childDocs = await Child.insertMany(children);
            childIds = childDocs.map((child) => child._id);
        }

        // Experiences
        let experienceIds = [];
        if (experiences && experiences.length > 0) {
            const experienceDocs = await Experience.insertMany(experiences);
            experienceIds = experienceDocs.map((exp) => exp._id);
        }

        // Update application fields
        application.stages = stageIds;
        application.formations = formationIds;
        application.children = childIds;
        application.experiences = experienceIds;
        application = Object.assign(application, applicationData);

        // Save the application
        const savedApplication = await application.save();
        res.status(200).json(savedApplication);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addScoreToApplication = async (req, res) => {
    try {
        const { id } = req.params; // Application ID
        const { scoreData } = req.body;
        const userId = scoreData.user; // Assuming `user` field in `scoreData` holds the user's ID

        // Validate that each skill is at most 5
        const skillFields = [
            "skills",
            "knowledge",
            "trainingDiplomas",
            "expertise",
            "talents",
            "professionalNetwork",
            "experiences",
            "projects",
            "humanQualities",
            "salaryPresentation",
            "generalPresentation",
            "capacity",
        ];

        for (const field of skillFields) {
            if (scoreData[field] > 5) {
                return res
                    .status(400)
                    .json({ message: `${field} must not exceed 5.` });
            }
        }

        // Find the application
        const application = await Application.findById(id).populate(
            "score1 score2"
        );

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        // Check if the user has already submitted a score to this application
        if (
            (application.score1 &&
                application.score1.user.toString() === userId) ||
            (application.score2 &&
                application.score2.user.toString() === userId)
        ) {
            return res.status(400).json({
                message:
                    "User has already submitted a score for this application.",
            });
        }

        // Create a new score
        const newScore = new Score(scoreData);
        await newScore.save();

        // Attach the score to either score1 or score2
        if (!application.score1) {
            application.score1 = newScore._id;
        } else if (!application.score2) {
            application.score2 = newScore._id;
        } else {
            return res
                .status(400)
                .json({ message: "Application already has two scores." });
        }

        // Check if both scores are present to calculate moyenne
        if (application.score1 && application.score2) {
            const score1 = await Score.findById(application.score1);
            const score2 = await Score.findById(application.score2);

            // Calculate the moyenne
            const totalSkillsScore1 =
                score1.skills +
                score1.knowledge +
                score1.trainingDiplomas +
                score1.expertise +
                score1.talents +
                score1.professionalNetwork +
                score1.experiences +
                score1.projects +
                score1.humanQualities +
                score1.salaryPresentation +
                score1.generalPresentation +
                score1.capacity;
            const totalSkillsScore2 =
                score2.skills +
                score2.knowledge +
                score2.trainingDiplomas +
                score2.expertise +
                score2.talents +
                score2.professionalNetwork +
                score2.experiences +
                score2.projects +
                score2.humanQualities +
                score2.salaryPresentation +
                score2.generalPresentation +
                score2.capacity;
            const moyenne = (totalSkillsScore1 + totalSkillsScore2) / 2;

            application.moyenne = moyenne;
        }

        // Save the updated application
        await application.save();
        res.status(200).json(application);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getApplicationsByJobOffer = async (req, res) => {
    try {
        const { jobOfferId } = req.params;

        const applications = await Application.find({
            jobOffer: jobOfferId,
        }).sort({ moyenne: -1 });

        res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Point an application and send an interview email
const pointApplication = async (req, res) => {
    const { id } = req.params;
    const { date } = req.body;

    try {
        const application = await Application.findById(id);

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        // Update the interview date
        application.dateInterview = date;
        const savedApplication = await application.save();

        // // Send email
        const subject = "Interview Invitation";
        const message = `Dear ${application.firstName}, 

        You are invited to attend your interview on ${application.dateInterview}. Please come to our building.

        Additionally, please visit the following link to continue filling out your application details: 
        [Complete Your Application](http://localhost:5173/application/${application._id})

        Thank you, and we look forward to seeing you!`;

        await sendEmail(application.email, subject, message);

        res.status(200).json({
            message: "Interview scheduled and email sent",
            date,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get an application and its related entities
const getApplicationById = async (req, res) => {
    const { id } = req.params;

    try {
        const application = await Application.findById(id)
            .populate("jobOffer")
            .populate("stages")
            .populate("formations")
            .populate("children")
            .populate("experiences")
            .populate("score1")
            .populate("score2");

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        res.status(200).json(application);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Accept an application
const acceptApplication = async (req, res) => {
    const { id } = req.params;

    try {
        const application = await Application.findById(id).populate("jobOffer");

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        // Update the application status to 'Accepted'
        application.status = "Hired";
        await application.save();

        const jobOffer = await JobOffer.findById(application.jobOffer);

        let acceptedApplication = await AcceptedApplication.findOne({
            title: jobOffer.title,
            tag: jobOffer.tag,
        });

        if (!acceptedApplication) {
            // Create new AcceptedApplication if none exists
            const AcceptedApplicationCreated = await AcceptedApplication.create(
                {
                    title: jobOffer.title,
                    applications: [id],
                    tag: jobOffer.tag,
                }
            );
            return res
                .status(201)
                .json({ AcceptedApplication: AcceptedApplicationCreated });
        } else {
            // Add applications if the AcceptedApplication already exists
            if (!acceptedApplication.applications.includes(id)) {
                acceptedApplication.applications.push(application);
            }

            await acceptedApplication.save();
            res.status(200).json({ acceptedApplication });
        }

        res.status(200).json({
            message: "Application accepted",
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete an application and its related entities
const deleteApplication = async (req, res) => {
    const { id } = req.params;

    try {
        const application = await Application.findById(id);

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        // Delete related entities
        await Stage.deleteMany({ _id: { $in: application.stages } });
        await Formation.deleteMany({ _id: { $in: application.formations } });
        await Child.deleteMany({ _id: { $in: application.children } });
        await Experience.deleteMany({ _id: { $in: application.experiences } });

        // Delete the application
        await application.deleteOne();
        res.status(200).json({
            message: "Application and related entities deleted successfully",
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getApplicationsByDate = async (req, res) => {
    try {
        const applications = await Application.find({
            status: "Pending",
            dateInterview: { $ne: null },
        })
            .sort({ dateInterview: 1 })
            .populate("jobOffer");

        res.status(200).json(applications);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = {
    createInitialApplication,
    completeApplication,
    addScoreToApplication,
    getApplicationsByJobOffer,
    pointApplication,
    getApplicationById,
    acceptApplication,
    deleteApplication,
    getApplicationsByDate,
};
