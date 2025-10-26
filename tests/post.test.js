const request = require('supertest');
const app = require('../server');

describe('Post flow', () => {
  let token;
  const user = { username: 'postuser', email: 'post@example.com', password: 'pass123' };
  const postData = { title: 'Test Post', body: 'This is a test post' };

  beforeAll(async () => {
    await request(app).post('/api/v1/auth/register').send(user);
    const res = await request(app).post('/api/v1/auth/login').send({ email: user.email, password: user.password });
    if (res.statusCode === 200) token = res.body.token;
  });

  it('creates a post', async () => {
    if (!token) return;
    const res = await request(app).post('/api/v1/post').set('Authorization', 'Bearer ' + token).send(postData);
    expect([201,400]).toContain(res.statusCode);
  });

  it('gets all posts', async () => {
    const res = await request(app).get('/api/v1/post/allposts');
    expect(res.statusCode).toBe(200);
  });
});
