# CyberQuest – Multilingual Cybercrime Awareness

A beginner-friendly full-stack starter project for learning cyber safety in English, Tamil and Hindi.

## Technology
- Frontend: React + Vite + Tailwind CSS + i18next
- Backend: Java 21 + Spring Boot + Spring Security + JWT + REST API
- Database: MySQL
- Voice: Browser Web Speech API
- Videos: HTML5 video element

## Prerequisites
Install:
1. Node.js 20+ and npm
2. Java JDK 21
3. Maven 3.9+
4. MySQL 8+

## 1. Create the database
Open MySQL Workbench or MySQL command line and run:

```sql
CREATE DATABASE cyberquest;
```

## 2. Configure the backend
Open `backend/src/main/resources/application.properties`.
Change `spring.datasource.username` and `spring.datasource.password` to your MySQL credentials.

Open a terminal in the `backend` folder and run:

```bash
mvn spring-boot:run
```

Backend runs at: http://localhost:8080

## 3. Run the frontend
Open another terminal in the `frontend` folder and run:

```bash
npm install
npm run dev
```

Open the local address printed by Vite (normally http://localhost:5173).

## Demo account
Register a new account from the Sign up page. The backend stores the account in MySQL.
The first registered account does not automatically become an administrator; this starter intentionally has no public admin-registration option.

## What is included
- Landing page and English/Tamil/Hindi language switcher
- Sign up and login with JWT authentication
- Dashboard with progress summary
- Awareness lessons
- Scam-spotting quiz with feedback and score
- Voice reading using browser speech synthesis
- Emergency help information for India (1930 and cybercrime.gov.in)
- Basic REST API and MySQL persistence for users and quiz results

## Notes
- This is an educational starter, not a production-ready banking or emergency-response system.
- Use fictional examples only. Never ask users to enter real OTPs, UPI PINs, passwords, card details or bank credentials.
- Web Speech API voice availability depends on the browser/device and installed language voices. If Tamil or Hindi voice is unavailable, the browser may use a fallback voice.
- Before public deployment, add email/mobile verification, password reset, rate limiting, HTTPS, stronger validation, privacy policy, backups and security testing.
