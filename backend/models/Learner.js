const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const learnerSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [100, 'Full name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    mobileNumber: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
      match: [/^[0-9]{10}$/, 'Please enter a valid 10-digit mobile number'],
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [5, 'Age must be at least 5'],
      max: [100, 'Age cannot exceed 100'],
    },
    gender: {
      type: String,
      required: [true, 'Gender is required'],
      enum: {
        values: ['Male', 'Female', 'Other', 'Prefer not to say'],
        message: 'Gender must be Male, Female, Other, or Prefer not to say',
      },
    },
    preferredLanguage: {
      type: String,
      required: [true, 'Preferred language is required'],
      trim: true,
    },
    educationalBackground: {
      type: String,
      required: [true, 'Educational background is required'],
      enum: {
        values: [
          'No Formal Education',
          'Primary School',
          'Middle School',
          'High School',
          'Diploma',
          'Undergraduate',
          'Postgraduate',
          'Other',
        ],
        message: 'Please select a valid educational background',
      },
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false, // Exclude password from query results by default
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving
learnerSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare entered password with hashed password
learnerSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Learner', learnerSchema);
