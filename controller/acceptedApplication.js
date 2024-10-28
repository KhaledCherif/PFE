const AcceptedApplication = require("../models/AcceptedApplication");
const Application = require("../models/Application");

// Create a new AcceptedApplication or add to an existing one
const createOrAddAcceptedApplication = async (req, res) => {
    const { title, applications, tag } = req.body;

    try {
        const application = await Application.findById(id).populate("jobOffer");

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        // Update the application status to 'Accepted'
        application.status = "Hired";
        await application.save();

        let AcceptedApplication = await AcceptedApplication.findOne({
            title,
            tag,
        });

        if (!AcceptedApplication) {
            // Create new AcceptedApplication if none exists
            const AcceptedApplicationCreated = await AcceptedApplication.create(
                {
                    title,
                    applications,
                    tag,
                }
            );
            return res
                .status(201)
                .json({ AcceptedApplication: AcceptedApplicationCreated });
        } else {
            // Add applications if the AcceptedApplication already exists
            applications.forEach((application) => {
                if (!AcceptedApplication.applications.includes(application)) {
                    AcceptedApplication.applications.push(application);
                }
            });

            await AcceptedApplication.save();
            res.status(200).json({ AcceptedApplication });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all AcceptedApplications
const getAcceptedApplications = async (req, res) => {
    try {
        const AcceptedApplications = await AcceptedApplication.find().populate(
            "applications"
        );
        res.status(200).json({ AcceptedApplications });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a AcceptedApplication by ID
const getAcceptedApplicationById = async (req, res) => {
    const { id } = req.params;

    try {
        const AcceptedApplication = await AcceptedApplication.findById(
            id
        ).populate("applications");

        if (!AcceptedApplication) {
            return res
                .status(404)
                .json({ message: "Accepted application not found" });
        }

        res.status(200).json({ AcceptedApplication });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get AcceptedApplication by Title and Tag
const getAcceptedApplicationByTitleAndTag = async (req, res) => {
    const { title } = req.params;
    const { tag } = req.query;

    try {
        const query = { title };
        if (tag) query.tag = tag;

        const AcceptedApplication = await AcceptedApplication.findOne(
            query
        ).populate("applications");

        if (!AcceptedApplication) {
            return res
                .status(404)
                .json({ message: "Accepted application not found" });
        }

        res.status(200).json({ AcceptedApplication });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a AcceptedApplication by ID
const deleteAcceptedApplication = async (req, res) => {
    const { id } = req.params;

    try {
        const AcceptedApplication = await AcceptedApplication.findByIdAndDelete(
            id
        );

        if (!AcceptedApplication) {
            return res
                .status(404)
                .json({ message: "Accepted application not found" });
        }

        res.status(200).json({
            message: "Accepted application deleted successfully",
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createOrAddAcceptedApplication,
    getAcceptedApplications,
    getAcceptedApplicationById,
    getAcceptedApplicationByTitleAndTag,
    deleteAcceptedApplication,
};
