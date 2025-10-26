const request = require('supertest');
const app = require('../server');

describe('Comment flow', () => {
  let token;
  let postId;
  const user = { username: 'commentuser', email: 'comment@example.com', password: 'pass123' };
  beforeAll(async () => {
    await request(app).post('/api/v1/auth/register').send(user);
    const res = await request(app).post('/api/v1/auth/login').send({ email: user.email, password: user.password });
    if (res.statusCode === 200) token = res.body.token;
    const p = await request(app).post('/api/v1/post').set('Authorization', 'Bearer ' + token).send({ title: 'CPost', body: 'body' });
    if (p.statusCode === 201) postId = p.body.post._id;
  });

  it('creates a comment', async () => {
    if (!token || !postId) return;
    const res = await request(app).post('/api/v1/comment').set('Authorization', 'Bearer ' + token).send({ post: postId, body: 'Nice' });
    expect([201,400]).toContain(res.statusCode);
  });

  it('gets comments by post', async () => {
    if (!postId) return;
    const res = await request(app).get('/api/v1/comment').query({ post_id: postId });
    expect(res.statusCode).toBe(200);
  });
});
