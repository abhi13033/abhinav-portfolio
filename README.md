# Abhinav Srivastava | Developer Portfolio
Frontend: React + Vite (GitHub Pages). Backend: Node.js, Express, MongoDB, Resend email, Gemini AI (Render).

## 1. Get three keys
- MongoDB Atlas: create a free cluster, copy the connection string, and allow your server under Network Access.
- Resend (resend.com): sign up with abhiprsri999@gmail.com and create an API key.
- Google AI Studio (aistudio.google.com): create a Gemini API key.

## 2. Push to GitHub
Create a public repository named `abhi13033.github.io`. In its Settings > Pages, set Source to **GitHub Actions**. Then:

    git init
    git add .
    git commit -m "Add MERN portfolio"
    git branch -M main
    git remote add origin https://github.com/abhi13033/abhi13033.github.io.git
    git push -u origin main

Use Git, not drag and drop, so the hidden `.github` folder is included. Never commit `.env`.

## 3. Deploy the backend on Render
New > Web Service > this repository. Root Directory `backend`, Build `npm install`, Start `npm start`. Add the variables from `backend/.env.example`.

## 4. Connect them
In GitHub: Settings > Secrets and variables > Actions > Variables, add `VITE_BACKEND_URL` with your Render address (no trailing slash). Then re-run the deploy under Actions.

## Run locally
    cd frontend
    npm install
    npm run dev
