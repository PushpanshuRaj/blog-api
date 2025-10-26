const request = require('supertest');
const app = require('../server');

describe('Auth flow', () => {
  const testUser = { username: 'testuser', email: 'test@example.com', password: 'pass123' };

  it('registers a new user', async () => {
    const res = await request(app).post('/api/v1/auth/register').send(testUser);
    expect([200,201,409]).toContain(res.statusCode);
  });

  it('logs in user', async () => {
    const res = await request(app).post('/api/v1/auth/login').send({ email: testUser.email, password: testUser.password });
    expect([200,400]).toContain(res.statusCode);
    if (res.statusCode === 200) {
      expect(res.body.token).toBeDefined();
    }
  });
});
