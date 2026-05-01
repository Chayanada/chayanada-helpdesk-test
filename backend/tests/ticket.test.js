require('dotenv').config();

const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');

beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URI);
});

afterAll(async () => {
    await mongoose.connection.close();
});

describe('Ticket API', () => {

    let createdId;

    // POST
    test('POST /tickets — should create a ticket', async () => {
        const res = await request(app)
            .post('/tickets')
            .send({
                title: 'Test ticket',
                description: 'Test description',
                contact: 'test@email.com'
            });
        expect(res.statusCode).toBe(201);
        expect(res.body.title).toBe('Test ticket');
        expect(res.body.status).toBe('pending');
        createdId = res.body._id;
    });

    // GET all
    test('GET /tickets — should return array', async () => {
        const res = await request(app).get('/tickets');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    // GET by id
    test('GET /tickets/:id — should return one ticket', async () => {
        const res = await request(app).get(`/tickets/${createdId}`);
        expect(res.statusCode).toBe(200);
        expect(res.body._id).toBe(createdId);
    });

    // PATCH
    test('PATCH /tickets/:id — should update status', async () => {
        const res = await request(app)
            .patch(`/tickets/${createdId}`)
            .send({ status: 'accepted' });
        expect(res.statusCode).toBe(200);
        expect(res.body.status).toBe('accepted');
    });

    // PATCH invalid status
    test('PATCH /tickets/:id — should reject invalid status', async () => {
        const res = await request(app)
            .patch(`/tickets/${createdId}`)
            .send({ status: 'invalid' });
        expect(res.statusCode).toBe(400);
    });

    // GET not found
    test('GET /tickets/:id — should return 404 if not found', async () => {
        const res = await request(app).get('/tickets/000000000000000000000000');
        expect(res.statusCode).toBe(404);
    });
});