
const express = require("express");
const Item = require("../models/Item");
const protect = require("../middleware/protect");
const adminOnly = require("../middleware/adminOnly");

const router = express.Router();

// GET ALL COURSES (PUBLIC)
router.get("/", async (req, res) => {
  try {
    const courses = await Item.find()
      .populate("createdBy", "name email");

    res.status(200).json({
      count: courses.length,
      courses
    });
  } catch (error) {
    console.log("GET COURSES ERROR:", error.message);

    res.status(500).json({
      message: "Failed to retrieve courses"
    });
  }
});

// GET ONE COURSE (PUBLIC)
router.get("/:id", async (req, res) => {
  try {
    const course = await Item.findById(req.params.id)
      .populate("createdBy", "name email");

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    res.status(200).json({ course });
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve course"
    });
  }
});

// CREATE COURSE (AUTHENTICATED USERS)
router.post("/", protect, async (req, res) => {
  try {
    const {
      courseName,
      courseCode,
      description,
      duration,
      fee
    } = req.body;

    const course = await Item.create({
      courseName,
      courseCode,
      description,
      duration,
      fee,
      createdBy: req.user._id
    });

    res.status(201).json({
      message: "Course created successfully",
      course
    });
  } catch (error) {
    console.log("CREATE COURSE ERROR:", error);

    res.status(400).json({
      message: "Failed to create course"
    });
  }
});

// UPDATE COURSE (CREATOR OR ADMIN)
router.put("/:id", protect, async (req, res) => {
  try {
    const course = await Item.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    const isOwner = course.createdBy.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message: "Not allowed to update this course"
      });
    }

    const allowedFields = [
      "courseName",
      "courseCode",
      "description",
      "duration",
      "fee"
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        course[field] = req.body[field];
      }
    });

    await course.save();

    res.status(200).json({
      message: "Course updated successfully",
      course
    });
  } catch (error) {
    console.log("UPDATE COURSE ERROR:", error.message);

    res.status(400).json({
      message: "Failed to update course"
    });
  }
});

// DELETE COURSE (ADMIN ONLY)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const course = await Item.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    await course.deleteOne();

    res.status(200).json({
      message: "Course deleted successfully"
    });
  } catch (error) {
    console.log("DELETE COURSE ERROR:", error.message);

    res.status(400).json({
      message: "Failed to delete course"
    });
  }
});

module.exports = router;
