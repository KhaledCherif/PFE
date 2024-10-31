const ReserveApplication = require("../models/ReserveApplication");
const Application = require("../models/Application");

// Create a new ReserveApplication or add to an existing one
const createOrAddReserveApplication = async (req, res) => {
    const { title, applications, tag } = req.body;

    try {
        let reserveApplication = await ReserveApplication.findOne({
            title,
            tag,
        });

        if (!reserveApplication) {
            // Create new ReserveApplication if none exists
            const reserveApplicationCreated = await ReserveApplication.create({
                title,
                applications,
                tag,
            });
            return res
                .status(201)
                .json({ reserveApplication: reserveApplicationCreated });
        } else {
            // Add applications if the ReserveApplication already exists
            applications.forEach((application) => {
                if (!reserveApplication.applications.includes(application)) {
                    reserveApplication.applications.push(application);
                }
            });

            await reserveApplication.save();
            res.status(200).json({ reserveApplication });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all ReserveApplications
const getReserveApplications = async (req, res) => {
    try {
        const reserveApplications = await ReserveApplication.find().populate(
            "applications"
        );
        res.status(200).json({ reserveApplications });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a ReserveApplication by ID
const getReserveApplicationById = async (req, res) => {
    const { id } = req.params;

    try {
        const reserveApplication = await ReserveApplication.findById(
            id
        ).populate("applications");

        if (!reserveApplication) {
            return res
                .status(404)
                .json({ message: "Reserve application not found" });
        }

        res.status(200).json({ reserveApplication });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get ReserveApplication by Title and Tag
const getReserveApplicationByTitleAndTag = async (req, res) => {
    const { title } = req.params;
    const { tag } = req.query;

    try {
        const query = { title };
        if (tag) query.tag = tag;

        const reserveApplication = await ReserveApplication.findOne(
            query
        ).populate("applications");

        if (!reserveApplication) {
            return res
                .status(404)
                .json({ message: "Reserve application not found" });
        }

        res.status(200).json({ reserveApplication });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a ReserveApplication by ID
const deleteReserveApplication = async (req, res) => {
    const { id } = req.params;

    try {
        const reserveApplication = await ReserveApplication.findByIdAndDelete(
            id
        );

        if (!reserveApplication) {
            return res
                .status(404)
                .json({ message: "Reserve application not found" });
        }

        res.status(200).json({
            message: "Reserve application deleted successfully",
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const acceptReservedApplication = async (req, res) => {
    const { id } = req.params;

    try {
        const application = await Application.findById(id);

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        application.status = "Hired";
        await application.save();

        const reserveApplication = await ReserveApplication.findOne({
            applications: id,
        });

        if (reserveApplication) {
            reserveApplication.applications =
                reserveApplication.applications.filter(
                    (appId) => appId.toString() !== id
                );
            await reserveApplication.save();
        }

        res.status(200).json({
            message:
                "Reserved application accepted and removed from ReserveApplication",
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createOrAddReserveApplication,
    getReserveApplications,
    getReserveApplicationById,
    getReserveApplicationByTitleAndTag,
    deleteReserveApplication,
    acceptReservedApplication,
};
