const express = require('express');
const router = express.Router();
const controller = require('../controllers/ticket.controller');

router.post('/', controller.createTicket);
router.get('/', controller.getTickets);
router.get('/:id', controller.getTicketById);
router.patch('/:id', controller.updateTicket);

module.exports = router;