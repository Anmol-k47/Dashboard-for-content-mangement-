const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const User = require('../models/user');

describe('Authentication Endpoints', () => {
    beforeAll(async () => {
        // Connect to test database
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/streaming-platform-test');
    });

    afterAll(async () => {
        // Clean up and close connection
        await User.deleteMany({});
        await mongoose.connection.close();
    });

    beforeEach(async () => {
        // Clean up before each test
        await User.deleteMany({});
    });

    describe('POST /api/register', () => {
        it('should register a new user successfully', async () => {
            const userData = {
                userName: 'testuser',
                email: 'test@example.com',
                password: 'Test123456'
            };

            const response = await request(app)
                .post('/api/register')
                .send(userData)
                .expect(201);

            expect(response.body.message).toBe('User registered successfully');
            expect(response.body.user.userName).toBe('testuser');
            expect(response.body.user.email).toBe('test@example.com');
        });

        it('should return 400 for invalid email', async () => {
            const userData = {
                userName: 'testuser',
                email: 'invalid-email',
                password: 'Test123456'
            };

            const response = await request(app)
                .post('/api/register')
                .send(userData)
                .expect(400);

            expect(response.body.message).toContain('email');
        });

        it('should return 400 for weak password', async () => {
            const userData = {
                userName: 'testuser',
                email: 'test@example.com',
                password: 'weak'
            };

            const response = await request(app)
                .post('/api/register')
                .send(userData)
                .expect(400);

            expect(response.body.message).toContain('Password');
        });

        it('should return 409 for duplicate user', async () => {
            const userData = {
                userName: 'testuser',
                email: 'test@example.com',
                password: 'Test123456'
            };

            // Create first user
            await request(app)
                .post('/api/register')
                .send(userData)
                .expect(201);

            // Try to create duplicate
            const response = await request(app)
                .post('/api/register')
                .send(userData)
                .expect(409);

            expect(response.body.message).toContain('already exists');
        });
    });

    describe('POST /api/', () => {
        beforeEach(async () => {
            // Create a test user for login tests
            const userData = {
                userName: 'testuser',
                email: 'test@example.com',
                password: 'Test123456'
            };

            await request(app)
                .post('/api/register')
                .send(userData);
        });

        it('should login successfully with valid credentials', async () => {
            const loginData = {
                userName: 'testuser',
                password: 'Test123456'
            };

            const response = await request(app)
                .post('/api/')
                .send(loginData)
                .expect(200);

            expect(response.body.message).toBe('Login successful');
            expect(response.body.user.userName).toBe('testuser');
        });

        it('should return 401 for invalid credentials', async () => {
            const loginData = {
                userName: 'testuser',
                password: 'wrongpassword'
            };

            const response = await request(app)
                .post('/api/')
                .send(loginData)
                .expect(401);

            expect(response.body.message).toBe('Invalid credentials');
        });

        it('should return 400 for missing credentials', async () => {
            const response = await request(app)
                .post('/api/')
                .send({})
                .expect(400);

            expect(response.body.message).toBe('Username and password are required');
        });
    });
});
