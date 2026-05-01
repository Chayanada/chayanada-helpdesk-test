const Ticket = require('../models/ticket.model');

//init
const validStatuses = ['pending', 'accepted', 'resolved', 'rejected'];

// Create a new ticket (POST /tickets)
exports.createTicket = async (req, res) => {
    try {
        const newTicket = new Ticket(req.body);
        const savedTicket = await newTicket.save();
        res.status(201).json(savedTicket);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// GET all Tickets sort by lastest and status (GET/ tickets)
exports.getTickets = async (req, res) => {
    try {
        const { status } = req.query;
        const filter = {};
        if (status) {
            filter.status = status;
        }
        const tickets = await Ticket.find(filter).sort({ updatedAt: -1 });
        res.json(tickets);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

//GET single ticket by ID (GET /tickets/:id)
exports.getTicketById = async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id);
        if (!ticket) {
            return res.status(404).json({message: 'Ticket not found'})
        }
        res.json(ticket);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// PATCH update ticket status (PATCH /tickets/:id)
exports.updateTicket = async (req, res) => {
    try {
        const { status } = req.body;
        if (!status || !validStatuses.includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }
        const updated = await Ticket.findByIdAndUpdate(
            req.params.id,
            { status },
            { returnDocument: 'after', runValidators: true }
        );
        if (!updated) return res.status(404).json({ message: 'Ticket not found' });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};