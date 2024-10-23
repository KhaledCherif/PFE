const JobOffer = require("../models/JobOffer");

// Create a new job offer
const createJobOffer = async (req, res) => {
    const { user, title, numberOfPeopleWanted, tags, description, endDate } =
        req.body;

    try {
        const newJobOffer = new JobOffer({
            user,
            title,
            numberOfPeopleWanted,
            tags,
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
        const jobOffer = await JobOffer.findByIdAndDelete(id);

        if (!jobOffer) {
            return res.status(404).json({ message: "Job offer not found" });
        }

        res.status(200).json({ message: "Job offer deleted successfully" });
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
