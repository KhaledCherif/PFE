const JobOffer = require("../models/JobOffer");
const Application = require("../models/Application");
const ReserveApplication = require("../models/ReserveApplication");

// Create a new job offer
const createJobOffer = async (req, res) => {
    const { user, title, numberOfPeopleWanted, tag, description, endDate } =
        req.body;

    try {
        const newJobOffer = new JobOffer({
            user,
            title,
            numberOfPeopleWanted,
            tag,
            description,
            endDate,
        });

        const savedJobOffer = await newJobOffer.save();
        res.status(201).json(savedJobOffer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all job offers
const getJobOffers = async (req, res) => {
    try {
        const jobOffers = await JobOffer.find();
        res.status(200).json(jobOffers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a single job offer by ID
const getJobOfferById = async (req, res) => {
    const { id } = req.params;
    try {
        const jobOffer = await JobOffer.findById(id);

        if (!jobOffer) {
            return res.status(404).json({ message: "Job offer not found" });
        }

        res.status(200).json(jobOffer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update a job offer by ID
const updateJobOffer = async (req, res) => {
    const { id } = req.params;
    const updates = req.body;

    try {
        const jobOffer = await JobOffer.findByIdAndUpdate(id, updates, {
            new: true,
        });

        if (!jobOffer) {
            return res.status(404).json({ message: "Job offer not found" });
        }

        res.status(200).json(jobOffer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a job offer by ID
const deleteJobOffer = async (req, res) => {
    const { id } = req.params;

    try {
        // Fetch the job offer by ID
        const jobOffer = await JobOffer.findById(id);

        if (!jobOffer) {
            return res.status(404).json({ message: "Job offer not found" });
        }

        // Find all applications with jobOffer equal to the current jobOffer's ID
        const applications = await Application.find({ jobOffer: jobOffer._id });

        for (const application of applications) {
            if (application.moyenne > 49 && application.status !== "Hired") {
                // Check if the ReservedApplication exists by title or create a new one
                let reservedApp = await ReserveApplication.findOne({
                    title: jobOffer.title,
                });

                if (!reservedApp) {
                    reservedApp = new ReserveApplication({
                        title: jobOffer.title,
                        applications: [],
                    });
                }

                // Add the application ID to the reserved applications array if not already present
                if (!reservedApp.applications.includes(application._id)) {
                    reservedApp.applications.push(application._id);
                    await reservedApp.save();
                }
            } else if (
                (application.moyenne < 50 || !application.moyenne) &&
                application.status === "Pending"
            ) {
                // Delete the application if moyenne < 50 or undefined and status is Pending
                await Application.findByIdAndDelete(application._id);
                console.log(`Deleted application for ${application.firstName}`);
            }
        }

        // Delete the job offer after processing all applications
        await JobOffer.findByIdAndDelete(id);

        res.status(200).json({
            message:
                "Job offer and relevant applications processed successfully",
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createJobOffer,
    getJobOffers,
    getJobOfferById,
    updateJobOffer,
    deleteJobOffer,
};
