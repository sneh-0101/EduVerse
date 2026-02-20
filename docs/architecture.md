# EduVerse Architecture

## Overview
EduVerse is split into a backend API (Express + MongoDB) and a frontend SPA (React + Vite). Each module maps to a dedicated route group and data model to keep responsibilities isolated.

## Folder Structure
```
backend/
  src/
    config/
    controllers/
    middlewares/
    models/
    routes/
    seed/
    utils/
frontend/
  src/
    components/
    pages/
    services/
    styles/
```

## Module Responsibilities
- **Authentication**: JWT-based login, registration, and OTP-based password reset.
- **Student Profiles**: Profile data stored separately from auth details for clean separation.
- **Projects**: Project CRUD with moderation and ratings.
- **Courses**: Admin-managed learning resources with progress tracking on the client.
- **Challenges**: Contest scheduling + submissions + leaderboards.
- **Tools**: Resume, portfolio, cover letter, and quizzes stored as artifacts.
- **Forum**: Q&A discussions with vote tracking.
- **Jobs**: Listings + job applications + company metadata.
- **Admin**: Dashboard and moderation endpoints.
- **AI**: Placeholder endpoints for career recommendations and insights.
- **Teams/Collaboration**: Shared team space and invitations.
- **Notifications**: Event-driven updates for students.
- **Search**: Unified search across projects and students.
- **Chat**: Direct or group messaging.
