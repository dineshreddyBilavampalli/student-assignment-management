
const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    deadline: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Submitted'],
        default: 'Pending'
    }
});

module.exports = mongoose.model('Assignment', assignmentSchema);
