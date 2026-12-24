const mongoose = require("mongoose");
const Complaint = require("../models/Complaint");

const CATEGORIES = Complaint.CATEGORIES;
const STATUSES = Complaint.STATUSES;
const ALLOWED_UPDATE_FIELDS = [
  "studentName",
  "rollNumber",
  "email",
  "category",
  "location",
  "description",
  "status",
];

const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const validateId = (id, res) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400).json({ message: "Invalid complaint id" });
    return false;
  }
  return true;
};

exports.createComplaint = async (req, res, next) => {
  try {
    const {
      studentName,
      rollNumber,
      email,
      category,
      location,
      description,
    } = req.body || {};

    const complaint = await Complaint.create({
      studentName,
      rollNumber,
      email,
      category,
      location,
      description,
      status: "Pending",
    });

    res.status(201).json(complaint);
  } catch (error) {
    next(error);
  }
};

exports.getComplaints = async (req, res, next) => {
  try {
    const { rollNumber, category, status, sort } = req.query;
    const filter = {};

    if (sort !== undefined && sort !== "") {
      if (!["asc", "desc"].includes(sort)) {
        return res
          .status(400)
          .json({ message: "Sort must be either 'asc' or 'desc'" });
      }
    }
    const sortOrder = sort === "asc" ? 1 : -1;

    if (rollNumber !== undefined && rollNumber !== "") {
      filter.rollNumber = {
        $regex: escapeRegex(String(rollNumber).trim()),
        $options: "i",
      };
    }

    if (category !== undefined && category !== "") {
      if (!CATEGORIES.includes(category)) {
        return res.status(400).json({
          message: `Category must be one of: ${CATEGORIES.join(", ")}`,
        });
      }
      filter.category = category;
    }

    if (status !== undefined && status !== "") {
      if (!STATUSES.includes(status)) {
        return res.status(400).json({
          message: `Status must be one of: ${STATUSES.join(", ")}`,
        });
      }
      filter.status = status;
    }

    const complaints = await Complaint.find(filter).sort({
      createdAt: sortOrder,
    });

    res.status(200).json({ count: complaints.length, complaints });
  } catch (error) {
    next(error);
  }
};

exports.getComplaintById = async (req, res, next) => {
  try {
    if (!validateId(req.params.id, res)) return;

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.status(200).json(complaint);
  } catch (error) {
    next(error);
  }
};

exports.updateComplaint = async (req, res, next) => {
  try {
    if (!validateId(req.params.id, res)) return;

    const updates = {};
    for (const field of ALLOWED_UPDATE_FIELDS) {
      if (req.body && req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "No fields provided to update" });
    }

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    for (const [key, value] of Object.entries(updates)) {
      complaint[key] = value;
    }

    await complaint.save();

    res.status(200).json(complaint);
  } catch (error) {
    next(error);
  }
};

exports.deleteComplaint = async (req, res, next) => {
  try {
    if (!validateId(req.params.id, res)) return;

    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.status(200).json({
      message: "Complaint deleted successfully",
      id: complaint._id,
    });
  } catch (error) {
    next(error);
  }
};
