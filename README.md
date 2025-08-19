# Backend Performance Optimization and CI/CD Automation

## Features
- Optimized API endpoints
- PostgreSQL database with connection pooling
- Redis caching for frequent queries
- Automated tests with Jest
- CI/CD pipeline with GitHub Actions
- Dockerized backend

## How to Run
1. Install dependencies: `npm install`
2. Create a `.env` file with your database and Redis config
3. Start server: `npm start`
4. Run tests: `npm test`
5. Docker: `docker build -t backend-optimization .` and `docker run -p 3000:3000 backend-optimization`