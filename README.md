# EduVerse — Student Innovation Platform

EduVerse is a full-stack platform for student innovation, collaboration, and career readiness. It includes authentication, student profiles, project showcases, learning resources, challenges, tools, community forums, job board, admin moderation, and AI-assisted features.

## Modules & How They Work

### 1) Authentication
- Email/password registration and login with JWT tokens.
- OTP-based password reset via email.

### 2) Student Profiles
- Profile management with skills, education, achievements, certificates, and social links.
- Data stored in a dedicated `Profile` model linked to the `User`.

### 3) Project Showcase
- Students create projects with media links, GitHub URLs, and tech tags.
- Admins approve/reject projects and can mark featured items.

### 4) Learning Resources
- Admin-managed tutorials, PDFs, and videos.
- Progress tracking stored client-side (ready for future persistence).

### 5) Challenges & Hackathons
- Daily/weekly/monthly challenge scheduling.
- Submission records and leaderboard tracking.

### 6) Student Tools
- Resume builder, portfolio builder, cover letter generator, and quizzes.
- Tool outputs stored as `ToolArtifact` records.

### 7) Community Forum
- Question & answer posts with vote tracking.

### 8) Internship/Job Board
- Job listings with filters, applications, and company profiles.

### 9) Admin Dashboard
- Analytics, student management, project moderation, course updates, and job approvals.

### 10) Advanced Features
- Team collaboration, notifications, search & filters, and chat infrastructure.

### 11) AI Features
- Career recommendations, resume scoring, project idea generator, and mentor chatbot.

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

## Local Setup

### Backend
```bash
cd backend
npm install
npm run dev
```

Create a `.env` file in `backend/`:
```
MONGODB_URI=mongodb://127.0.0.1:27017/eduverse
JWT_SECRET=replace_me
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_user
SMTP_PASS=your_pass
SMTP_FROM=noreply@eduverse.com
```

Seed sample data:
```bash
npm run seed
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Set the API URL in `frontend/.env`:
```
VITE_API_URL=http://localhost:5000/api
```

## Deployment Notes
- **Backend**: Deploy to Render, Railway, or AWS. Use environment variables for secrets.
- **Frontend**: Deploy to Vercel or Netlify. Set `VITE_API_URL` to the hosted API.
- **Database**: Use MongoDB Atlas for production clusters.

## Security Best Practices
- Use HTTPS, JWT expiration, and rate limiting.
- Validate request bodies before persisting.
- Keep secrets in environment variables.
- Use CORS and helmet policies as provided.
- Implement role-based access controls for admin routes.

## Sample Demo Data
Run `npm run seed` inside `backend/` to insert demo users, profiles, projects, courses, and challenges.

## API Documentation
See `docs/routes.md` for all endpoints and `docs/schema.md` for the data schema.
