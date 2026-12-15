# StageConnect+

> A full-stack platform for internships and final-year projects.

## Overview

StageConnect+ helps students manage internships, final-year projects and international preparation from one French-language platform. An Angular client works with an Express API and a MySQL database.

Most modules communicate with the API. The detailed project, document and feedback pages currently use sample data in the interface.

## Project Objectives

- Centralise the academic and professional journey of students.
- Simplify the search for internships.
- Support the monitoring of final-year projects.
- Provide useful visa information and presentation templates.

## Features

### Student Journey

- Internship search and filters by location, field and duration
- Final-year project overview
- Project detail, document and feedback interfaces
- Student profiles

### Resources

- Visa guide with country search
- Presentation template preview and download
- Notifications and news

### Account

- Registration and login
- Password recovery process
- Profile, notification, privacy and security settings

### API

- Resource routes for users, internships, projects, visas and presentations
- Internship applications
- Contact messages and account data export

## Technologies Used

| Technology | Usage |
|---|---|
| Angular 17.3 | Front-end application framework |
| TypeScript 5.4 | Programming language |
| RxJS 7.8 | Reactive data streams |
| Node.js and Express 4 | REST API |
| MySQL and mysql2 | Relational database and driver |
| JSON Web Token and bcryptjs | Authentication and password hashing |
| Helmet, CORS and express-rate-limit | HTTP protection |
| express-validator | Request validation |
| Font Awesome and Inter | Icons and typography |
| Angular SSR | Server-side rendering |

## UI/UX Design

The interface combines blue `#1E40AF` and indigo `#667EEA` with clear cards and status labels. Inter provides consistent typography, and animated transitions support navigation. Styles also consider reduced motion, dark colour preference and printing in selected pages.

## Project Architecture

The client is organised into pages, shared navigation and services. `ApiService` communicates with the Express server on port 3000. Server routes delegate requests to controllers, authentication middleware protects private operations, and MySQL stores users, projects, internships, visas and settings. See [DATABASE_STRUCTURE.md](backend/DATABASE_STRUCTURE.md).

## Installation

**Requirements:** Node.js compatible with Angular 17, npm and MySQL 8.

```bash
git clone https://github.com/dhiasaied/StageConnect-.git
cd StageConnect-
npm install
cd backend
npm install
cp config.env.example .env
```

Create the database and import its structure from the `backend` directory:

```bash
mysql -u root -p -e "CREATE DATABASE stage_connect_db"
mysql -u root -p stage_connect_db < database/stageconnect.sql
```

## Getting Started

Start the API from the `backend` directory:

```bash
npm run dev
```

In a second terminal, start the client from the project root:

```bash
npm start
```

The client opens at `http://localhost:4200` and the API at `http://localhost:3000`. Other commands from the root are `npm run build` and `npm test`.

## Project Structure

```text
StageConnect-/
├── src/app/pages/                     # Application pages
├── src/app/services/                  # API and authentication services
├── src/environments/                  # Client API addresses
├── src/assets/presentations/          # Presentation templates and previews
├── backend/config/                    # Database connection
├── backend/controllers/               # Business operations
├── backend/routes/                    # REST routes
├── backend/middleware/                # Authentication
├── backend/database/stageconnect.sql  # Database structure
└── SETUP.md                           # Detailed setup guide
```

## Configuration

Configure `backend/.env` from `config.env.example`:

| Variable | Purpose |
|---|---|
| `DB_HOST`, `DB_PORT`, `DB_NAME` | MySQL location |
| `DB_USER`, `DB_PASSWORD` | MySQL credentials |
| `PORT` | API port |
| `JWT_SECRET`, `JWT_EXPIRES_IN` | Token signature and duration |
| `CORS_ORIGIN` | Authorised client address |
| `UPLOAD_PATH`, `MAX_FILE_SIZE` | File settings |

The client API address is defined in `src/environments/`.

## Screenshots & Preview

Screenshots have not been added to this repository yet. To preview the project, run it locally as described in [Getting Started](#getting-started).

## Video Presentation

No video presentation is currently available for this project.

## Performance & Optimization

- Visa search uses delayed input to reduce repeated processing.
- Presentation previews use native lazy loading where configured.
- Angular production builds optimise the client.

## Responsive Design

Media queries at 480, 576, 768 and 1024 pixels adapt the platform to phones, tablets and desktops.

## Security

- Passwords are hashed with bcrypt.
- JSON Web Tokens authenticate protected API requests.
- Helmet, restricted CORS and a limit of 100 requests per 15 minutes help protect the API.
- Express Validator checks submitted data.

Use a strong, private `JWT_SECRET`, never commit the `.env` file and enable HTTPS in production. The client routes do not currently use an Angular route guard.

## Future Improvements

- Connect all project pages to the API.
- Deliver password recovery links by email.
- Protect private client routes.
- Add document upload and broader automated tests.

## Author

**Dhia Eddine Saied** - Full Stack Developer and UI/UX Designer

- GitHub: [@dhiasaied](https://github.com/dhiasaied)
- LinkedIn: [saied-dhia](https://www.linkedin.com/in/saied-dhia/)
- TikTok: [@devdhia](https://www.tiktok.com/@devdhia)

## License

© Dhia Eddine Saied — All Rights Reserved.
