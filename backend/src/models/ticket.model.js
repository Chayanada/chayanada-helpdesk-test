const mongoose = require('mongoose');

// Ticket table in MONGODB
const ticketSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    contact: { type: String, required: true },
    status: {
        type: String,
        required: true,
        enum: ['pending', 'accepted', 'resolved', 'rejected'],
        default: 'pending',
        index: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Ticket', ticketSchema);