const Application = require("../models/Application");

// Create a new application
const createApplication = async (req, res) => {
  const body = req.body;
  try {
    const newApplication = new Application(body);

    const savedApplication = await newApplication.save();
    res.status(201).json(savedApplication);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all applications
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find().populate("jobOffer");
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single application by ID
const getApplicationById = async (req, res) => {
  const { id } = req.params;
  try {
    const application = await Application.findById(id).populate("jobOffer");

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.status(200).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all applications by job offer ID
const getApplicationsByJobOfferId = async (req, res) => {
  const { jobOfferId } = req.params;
  try {
    const applications = await Application.find({
      jobOffer: jobOfferId,
    }).populate("jobOffer");

    if (applications.length === 0) {
      return res
        .status(404)
        .json({ message: "No applications found for this job offer" });
    }

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update an application by ID
const updateApplication = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  try {
    const application = await Application.findByIdAndUpdate(id, updates, {
      new: true,
    });

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.status(200).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete an application by ID
const deleteApplication = async (req, res) => {
  const { id } = req.params;

  try {
    const application = await Application.findByIdAndDelete(id);

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.status(200).json({ message: "Application deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  getApplicationsByJobOfferId,
};
