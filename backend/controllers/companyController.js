const Company = require("../models/Company");

// Get all companies for investment
exports.getCompanies = async (req, res) => {
  try {
    const companies = await Company.find({ verified: true }).populate("owner", "name");
    res.json(companies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single company
exports.getCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id).populate("owner", "name email");
    res.json(company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create company (for verification)
exports.createCompany = async (req, res) => {
  try {
    const company = await Company.create({
      ...req.body,
      owner: req.user.id
    });
    res.json(company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};