require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Complaint = require("../models/Complaint");

const sampleComplaints = [
  {
    studentName: "Priya Sharma",
    rollNumber: "CSE21",
    email: "priya.sharma@example.com",
    category: "Classroom",
    location: "Block A, Room 204",
    description:
      "The projector in Room 204 is not turning on and the smart board has no power.",
    status: "Pending",
  },
  {
    studentName: "Rahul Verma",
    rollNumber: "CSE08",
    email: "rahul.verma@example.com",
    category: "Laboratory",
    location: "Block C, Lab 2",
    description:
      "Two computer systems in Lab 2 are not booting and keyboards are missing.",
    status: "In Progress",
  },
  {
    studentName: "Sneha Kapoor",
    rollNumber: "ECE14",
    email: "sneha.kapoor@example.com",
    category: "Washroom",
    location: "Block B, Ground Floor",
    description:
      "The washroom tap is leaking continuously and one flush is not working.",
    status: "Resolved",
  },
  {
    studentName: "Arjun Mehta",
    rollNumber: "ME03",
    email: "arjun.mehta@example.com",
    category: "Library",
    location: "Central Library, Reading Hall",
    description:
      "Several tube lights in the reading hall are flickering and need replacement.",
    status: "In Progress",
  },
  {
    studentName: "Neha Gupta",
    rollNumber: "CSE33",
    email: "neha.gupta@example.com",
    category: "Internet",
    location: "Hostel Block D, Second Floor",
    description:
      "Wi-Fi signal is very weak in the second floor rooms and disconnects frequently.",
    status: "Pending",
  },
  {
    studentName: "Karan Singh",
    rollNumber: "EE19",
    email: "karan.singh@example.com",
    category: "Electricity",
    location: "Block E, Corridor",
    description:
      "The corridor light near the staircase is broken and it is very dark at night.",
    status: "Pending",
  },
];

const seed = async () => {
  await connectDB();

  const existingCount = await Complaint.countDocuments();
  if (existingCount > 0) {
    console.log(
      `Seed skipped: ${existingCount} complaint(s) already exist in this database.`
    );
    return;
  }

  const inserted = await Complaint.insertMany(sampleComplaints);
  console.log(`Seeded ${inserted.length} sample complaints successfully.`);
};

seed()
  .catch((error) => {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
  });
