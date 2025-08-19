const request = require('supertest');
const app = require('../src/app');

describe('GET /users/:id', () => {
  it('should return a user', async () => {
    const res = await request(app).get('/users/1');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('id');
  });
});