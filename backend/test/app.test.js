const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri(), { useNewUrlParser: true, useUnifiedTopology: true });
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});

test('GET /health returns ok', async () => {
  const res = await request(app).get('/health');
  expect(res.statusCode).toBe(200);
  expect(res.body.ok).toBe(true);
});

test('register/login flow works with JWT', async () => {
  const register = await request(app).post('/api/v1/auth/register').send({
    name: 'Test User',
    email: 'test.user@example.com',
    password: 'Password123!',
    role: 'receptionist'
  });
  expect(register.statusCode).toBe(201);
  expect(register.body.accessToken).toBeDefined();
  expect(register.body.user.email).toBe('test.user@example.com');

  const login = await request(app).post('/api/v1/auth/login').send({
    email: 'test.user@example.com',
    password: 'Password123!'
  });
  expect(login.statusCode).toBe(200);
  expect(login.body.accessToken).toBeDefined();
});

test('protected doctors route rejects unauthenticated requests', async () => {
  const res = await request(app).get('/api/v1/doctors');
  expect(res.statusCode).toBe(401);
});

test('authorized user can create doctor', async () => {
  const register = await request(app).post('/api/v1/auth/register').send({
    name: 'Reception',
    email: 'reception@example.com',
    password: 'Password123!',
    role: 'receptionist'
  });
  const token = register.body.accessToken;
  const doctor = await request(app)
    .post('/api/v1/doctors')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'Dr Sample', specialization: 'Pediatrics' });

  expect(doctor.statusCode).toBe(201);
  expect(doctor.body.name).toBe('Dr Sample');
  expect(doctor.body.specialization).toBe('Pediatrics');
});
