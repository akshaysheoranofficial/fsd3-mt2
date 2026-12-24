const express = require("express");
const {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
} = require("../controllers/complaint.controller");

const router = express.Router();

router
  .route("/")
  .post(createComplaint)
  .get(getComplaints);

router
  .route("/:id")
  .get(getComplaintById)
  .put(updateComplaint)
  .delete(deleteComplaint);

module.exports = router;
