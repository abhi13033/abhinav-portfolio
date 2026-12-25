# Abhinav Srivastava | Developer Portfolio

A responsive MERN stack portfolio with interactive 3D visuals and an AI assistant.

**Live site:** https://abhi13033.github.io/abhinav-portfolio/

## Features
- **Ask Ryno**, an AI assistant powered by Google Gemini that answers questions about my skills, projects and education, with basic replies if the AI is unavailable
- Interactive 3D space scene built with Three.js
- Rocket-themed journey timeline that follows your scroll
- Terminal-style command box and tilting project cards
- Enquiry form that saves messages to MongoDB and sends an email alert
- Downloadable resume and direct contact links
- Responsive layout with reduced-motion support

## Tech stack
| Layer | Tools |
|---|---|
| Frontend | React.js, Vite, Three.js, CSS3 |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| AI | Google Gemini API |
| Email | Resend |
| Hosting | GitHub Pages (frontend), Render (backend) |

## Project structure
```
frontend/            React application
  src/               components, data and styles
  public/            static files
backend/             Express REST API
  server.js
.github/workflows/   GitHub Pages deployment
```

## Run locally
You need Node.js (LTS).

**Backend**
```bash
cd backend
cp .env.example .env   # add your values
npm install
npm start              # http://localhost:5000
```
For local use, set `ALLOWED_ORIGIN=http://localhost:5173` in `.env`.

**Frontend** (in a second terminal)
```bash
cd frontend
echo "VITE_BACKEND_URL=http://localhost:5000" > .env
npm install
npm run dev            # http://localhost:5173
```

## Deployment
- **Frontend:** every push to `main` deploys to GitHub Pages. The repository variable `VITE_BACKEND_URL` holds the backend address.
- **Backend:** a Render web service with root directory `backend`, build command `npm install` and start command `npm start`. Add the variables listed in `backend/.env.example`.

Never commit `.env` files or keys.

## Contact
- Email: abhiprsri999@gmail.com
- LinkedIn: https://linkedin.com/in/abhinav-srivastava0305
- GitHub: https://github.com/abhi13033

© 2026 Abhinav Srivastava
