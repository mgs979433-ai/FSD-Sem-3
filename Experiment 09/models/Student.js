const mongoose = require('mongoose');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Student name is required'],
            trim: true,
            minlength: [2, 'Name must be at least 2 characters long'],
            maxlength: [100, 'Name cannot exceed 100 characters']
        },
        age: {
            type: Number,
            required: [true, 'Student age is required'],
            min: [1, 'Age must be at least 1'],
            max: [120, 'Age cannot exceed 120'],
            validate: {
                validator: Number.isInteger,
                message: 'Age must be a whole number'
            }
        },
        course: {
            type: String,
            required: [true, 'Course is required'],
            trim: true,
            minlength: [2, 'Course must be at least 2 characters long'],
            maxlength: [100, 'Course cannot exceed 100 characters']
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            trim: true,
            lowercase: true,
            unique: true,
            match: [EMAIL_REGEX, 'Please provide a valid email address']
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Student', studentSchema);
