const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');

const router = express.Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates fields for creating or updating a student.
 * When isUpdate is true, only fields present in the body are validated.
 */
function validateStudentPayload(body, isUpdate = false) {
    const errors = [];

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return ['Request body must be a JSON object'];
    }

    const { name, age, course, email } = body;

    if (isUpdate && name === undefined && age === undefined && course === undefined && email === undefined) {
        return ['Provide at least one field (name, age, course, or email) to update'];
    }

    if (!isUpdate || name !== undefined) {
        if (typeof name !== 'string' || name.trim().length < 2) {
            errors.push('name is required and must be at least 2 characters');
        }
    }

    if (!isUpdate || age !== undefined) {
        if (typeof age !== 'number' || !Number.isInteger(age) || age < 1 || age > 120) {
            errors.push('age is required and must be a whole number between 1 and 120');
        }
    }

    if (!isUpdate || course !== undefined) {
        if (typeof course !== 'string' || course.trim().length < 2) {
            errors.push('course is required and must be at least 2 characters');
        }
    }

    if (!isUpdate || email !== undefined) {
        if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
            errors.push('email is required and must be a valid email address');
        }
    }

    return errors;
}

// POST /students - Add a new student
router.post('/', async (req, res, next) => {
    try {
        const validationErrors = validateStudentPayload(req.body, false);
        if (validationErrors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validationErrors
            });
        }

        const { name, age, course, email } = req.body;
        const student = await Student.create({
            name: name.trim(),
            age,
            course: course.trim(),
            email: email.trim().toLowerCase()
        });

        return res.status(201).json({
            success: true,
            message: 'Student added successfully',
            data: student
        });
    } catch (error) {
        return next(error);
    }
});

// GET /students - Retrieve all students
router.get('/', async (req, res, next) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });
    } catch (error) {
        return next(error);
    }
});

// PUT /students/:id - Update a student by ID
router.put('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID format'
            });
        }

        const validationErrors = validateStudentPayload(req.body, true);
        if (validationErrors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validationErrors
            });
        }

        const updates = {};
        if (req.body.name !== undefined) updates.name = req.body.name.trim();
        if (req.body.age !== undefined) updates.age = req.body.age;
        if (req.body.course !== undefined) updates.course = req.body.course.trim();
        if (req.body.email !== undefined) updates.email = req.body.email.trim().toLowerCase();

        const updatedStudent = await Student.findByIdAndUpdate(id, updates, {
            new: true,
            runValidators: true
        });

        if (!updatedStudent) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Student updated successfully',
            data: updatedStudent
        });
    } catch (error) {
        return next(error);
    }
});

// DELETE /students/:id - Delete a student by ID
router.delete('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID format'
            });
        }

        const deletedStudent = await Student.findByIdAndDelete(id);

        if (!deletedStudent) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Student deleted successfully',
            data: deletedStudent
        });
    } catch (error) {
        return next(error);
    }
});

module.exports = router;
