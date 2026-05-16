const mongoose = require("mongoose");
const Course = require("../models/Course");

// Reject invalid MongoDB ids before querying the database.
const validateCourseId = (id) => mongoose.Types.ObjectId.isValid(id);

// Create a new course owned by the logged-in user.
const createCourse = async (req, res, next) => {
  try {
    const {
      title,
      description,
      price,
      duration,
      category,
      instructorName,
      courseImage
    } = req.body;

    if (
      !title ||
      !description ||
      price === undefined ||
      !duration ||
      !category ||
      !instructorName ||
      !courseImage
    ) {
      res.status(400);
      throw new Error("All course fields are required");
    }

    const course = await Course.create({
      title,
      description,
      price,
      duration,
      category,
      instructorName,
      courseImage,
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      data: course
    });
  } catch (error) {
    next(error);
  }
};

// Return every course for authenticated users.
const getAllCourses = async (req, res, next) => {
  try {
    const courses = await Course.find().populate("createdBy", "name email");

    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses
    });
  } catch (error) {
    next(error);
  }
};

// Return one course by its MongoDB id.
const getSingleCourse = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!validateCourseId(id)) {
      res.status(400);
      throw new Error("Invalid course ID");
    }

    const course = await Course.findById(id).populate("createdBy", "name email");

    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    res.status(200).json({
      success: true,
      data: course
    });
  } catch (error) {
    next(error);
  }
};

// Update only the allowed course fields sent by the client.
const updateCourse = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!validateCourseId(id)) {
      res.status(400);
      throw new Error("Invalid course ID");
    }

    const course = await Course.findById(id);

    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    const allowedFields = [
      "title",
      "description",
      "price",
      "duration",
      "category",
      "instructorName",
      "courseImage"
    ];

    // Loop over the allowed fields so unrelated properties cannot be written.
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        course[field] = req.body[field];
      }
    });

    const updatedCourse = await course.save();

    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: updatedCourse
    });
  } catch (error) {
    next(error);
  }
};

// Remove a course permanently by id.
const deleteCourse = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!validateCourseId(id)) {
      res.status(400);
      throw new Error("Invalid course ID");
    }

    const course = await Course.findById(id);

    if (!course) {
      res.status(404);
      throw new Error("Course not found");
    }

    await course.deleteOne();

    res.status(200).json({
      success: true,
      message: "Course deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCourse,
  getAllCourses,
  getSingleCourse,
  updateCourse,
  deleteCourse
};
