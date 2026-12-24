const Complaint = require("../models/Complaint");

exports.getDashboard = async (req, res, next) => {
  try {
    const [total, pending, inProgress, resolved] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: "Pending" }),
      Complaint.countDocuments({ status: "In Progress" }),
      Complaint.countDocuments({ status: "Resolved" }),
    ]);

    res.status(200).json({ total, pending, inProgress, resolved });
  } catch (error) {
    next(error);
  }
};
