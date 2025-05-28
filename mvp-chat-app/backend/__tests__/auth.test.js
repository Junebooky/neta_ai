const request = require('supertest');
const app = require('../index'); // Adjust path as necessary
const supabase = require('../utils/supabaseClient');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Mock external dependencies
jest.mock('../utils/supabaseClient');
jest.mock('bcryptjs');
// authMiddleware is automatically mocked due to its location in __mocks__

// Set a dummy JWT_SECRET for testing
process.env.JWT_SECRET = 'test_jwt_secret_key';

describe('Auth API', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  // Test Suite: POST /api/auth/signup
  describe('POST /api/auth/signup', () => {
    it('should register a new user successfully', async () => {
      supabase.from('users').insert.mockResolvedValue({ data: [{ id: 'new-user-id', email: 'test@example.com' }], error: null });
      bcrypt.hash.mockResolvedValue('hashedpassword');

      const res = await request(app)
        .post('/api/auth/signup')
        .send({ email: 'test@example.com', password: 'password123' });

      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('message', 'User created successfully.');
      expect(supabase.from('users').insert).toHaveBeenCalledWith([{ email: 'test@example.com', password_hash: 'hashedpassword' }]);
    });

    it('should return 409 if email already exists', async () => {
      supabase.from('users').insert.mockResolvedValue({ data: null, error: { code: '23505', message: 'User already exists' } });
      bcrypt.hash.mockResolvedValue('hashedpassword');

      const res = await request(app)
        .post('/api/auth/signup')
        .send({ email: 'existing@example.com', password: 'password123' });
      
      expect(res.statusCode).toEqual(409);
      expect(res.body).toHaveProperty('error', 'User with this email already exists.');
    });

    it('should return 400 if email or password is missing', async () => {
      const res = await request(app)
        .post('/api/auth/signup')
        .send({ email: 'test@example.com' }); // Missing password

      expect(res.statusCode).toEqual(400);
      expect(res.body).toHaveProperty('error', 'Email and password are required.');
    });

    it('should return 500 if Supabase client fails for other reasons', async () => {
      supabase.from('users').insert.mockResolvedValue({ data: null, error: { code: 'SOME_OTHER_CODE', message: 'Supabase error' } });
      bcrypt.hash.mockResolvedValue('hashedpassword');
      
      const res = await request(app)
        .post('/api/auth/signup')
        .send({ email: 'test@example.com', password: 'password123' });

      expect(res.statusCode).toEqual(500);
      expect(res.body).toHaveProperty('error', 'Error signing up user.');
    });
  });

  // Test Suite: POST /api/auth/login
  describe('POST /api/auth/login', () => {
    const mockUser = { id: 'user-123', email: 'test@example.com', password_hash: 'hashedpassword' };

    it('should login successfully with valid credentials', async () => {
      supabase.from('users').select().eq().single.mockResolvedValue({ data: mockUser, error: null });
      bcrypt.compare.mockResolvedValue(true);

      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'test@example.com', password: 'password123' });

      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('token');
      const decodedToken = jwt.verify(res.body.token, process.env.JWT_SECRET);
      expect(decodedToken.userId).toEqual(mockUser.id);
      expect(decodedToken.email).toEqual(mockUser.email);
    });

    it('should return 401 if email does not exist', async () => {
      supabase.from('users').select().eq().single.mockResolvedValue({ data: null, error: null });

      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'nonexistent@example.com', password: 'password123' });

      expect(res.statusCode).toEqual(401);
      expect(res.body).toHaveProperty('error', 'Invalid credentials or user not found.');
    });
    
    it('should return 401 if Supabase returns an error on user fetch', async () => {
      supabase.from('users').select().eq().single.mockResolvedValue({ data: null, error: { message: "DB Error"} });

      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'nonexistent@example.com', password: 'password123' });

      expect(res.statusCode).toEqual(401);
      expect(res.body).toHaveProperty('error', 'Invalid credentials or user not found.');
    });

    it('should return 401 if password incorrect', async () => {
      supabase.from('users').select().eq().single.mockResolvedValue({ data: mockUser, error: null });
      bcrypt.compare.mockResolvedValue(false);

      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'test@example.com', password: 'wrongpassword' });

      expect(res.statusCode).toEqual(401);
      expect(res.body).toHaveProperty('error', 'Invalid credentials.');
    });

    it('should return 400 if email or password is missing for login', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'test@example.com' }); // Missing password

      expect(res.statusCode).toEqual(400);
      expect(res.body).toHaveProperty('error', 'Email and password are required.');
    });
    
    it('should return 500 if JWT_SECRET is missing (simulated by unsetting it)', async () => {
      const originalSecret = process.env.JWT_SECRET;
      delete process.env.JWT_SECRET; // Simulate missing secret

      supabase.from('users').select().eq().single.mockResolvedValue({ data: mockUser, error: null });
      bcrypt.compare.mockResolvedValue(true);

      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'test@example.com', password: 'password123' });
      
      expect(res.statusCode).toEqual(500);
      expect(res.body).toHaveProperty('error', 'Internal server error: JWT configuration missing.');
      
      process.env.JWT_SECRET = originalSecret; // Restore secret
    });
  });
});
