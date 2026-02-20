# Backend API Routes

## Auth
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/forgot-password
- POST /api/auth/reset-password

## Profile
- GET /api/profile/me
- PUT /api/profile/me

## Projects
- GET /api/projects
- POST /api/projects
- GET /api/projects/:id
- PUT /api/projects/:id
- POST /api/projects/:id/comments
- POST /api/projects/:id/rating

## Courses
- GET /api/courses
- POST /api/courses (admin)
- PUT /api/courses/:id (admin)

## Challenges
- GET /api/challenges
- POST /api/challenges (admin)
- POST /api/challenges/:id/submissions
- GET /api/challenges/:id/leaderboard

## Tools
- GET /api/tools/artifacts
- POST /api/tools/artifacts

## Forum
- GET /api/forum/questions
- POST /api/forum/questions
- POST /api/forum/questions/:id/answers

## Jobs
- GET /api/jobs
- POST /api/jobs (admin)
- POST /api/jobs/:id/apply

## Admin
- GET /api/admin/dashboard
- GET /api/admin/students
- PATCH /api/admin/students/:id/status
- PATCH /api/admin/projects/:id/moderate
- PATCH /api/admin/courses/:id

## AI
- GET /api/ai/career
- POST /api/ai/resume-review
- POST /api/ai/project-ideas
- POST /api/ai/mentor-chat

## Teams
- GET /api/teams
- POST /api/teams
- POST /api/teams/:id/invite

## Notifications
- GET /api/notifications
- PATCH /api/notifications/:id/read

## Search
- GET /api/search?q=term

## Chat
- GET /api/chat
- POST /api/chat
