# Database Schema (MongoDB)

## Users
- fullName, email, password, role, status, avatarUrl, lastLoginAt

## Profiles
- user (ref)
- bio, skills[], education[], achievements[], certificates[], socialLinks

## Projects
- owner (ref)
- title, description, images[], demoVideoUrl, githubUrl
- techStack[], category, rating, status, comments[]

## Courses
- title, description, type, topic, contentUrl, duration, createdBy

## Challenges & Submissions
- challenge: title, cadence, startDate, endDate, leaderboard[]
- submission: challenge (ref), user (ref), repoUrl, demoUrl, notes, score

## Tools
- toolArtifact: user (ref), type, title, content, score

## Forum
- forumQuestion: author (ref), title, body, category, upvotes[], downvotes[]
- forumAnswer: question (ref), author (ref), body, upvotes[], downvotes[]

## Jobs
- company: name, description, location, website, logoUrl
- job: title, company (ref), location, type, description, skills[], isActive, postedBy
- jobApplication: job (ref), user (ref), resumeUrl, status

## Collaboration & Messaging
- team: name, description, owner, members[], projects[]
- message: sender, recipients[], body, room

## Notifications
- notification: user, title, message, type, read
