const request = require('supertest');
const app = require('./app');

describe('GET /', () => {
    it('should return correct response', async () => {
        const res = await request(app).get('/');
        expect(res.text).toBe('DevOps CI/CD Project Running ^-^');
    });
});