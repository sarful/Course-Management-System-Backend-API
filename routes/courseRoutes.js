const express = require("express");
const {
  createCourse,
  getAllCourses,
  getSingleCourse,
  updateCourse,
  deleteCourse
} = require("../controllers/courseController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Every course endpoint requires a valid login cookie.
router.use(protect);

router.route("/").post(createCourse).get(getAllCourses);
router.route("/:id").get(getSingleCourse).put(updateCourse).delete(deleteCourse);

module.exports = router;
