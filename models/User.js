const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// Stores application users who can authenticate and manage courses.
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6
    },
    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true
    }
  },
  {
    timestamps: true
  }
);

// Hash passwords automatically before saving new or updated users.
userSchema.pre("save", async function savePassword(next) {
  if (!this.isModified("password")) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare a plain password with the stored hashed password.
userSchema.methods.comparePassword = async function comparePassword(password) {
  return bcrypt.compare(password, this.password);
};

module.exports = mongoose.model("User", userSchema);
