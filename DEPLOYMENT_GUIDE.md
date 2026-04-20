# 🚀 RiskLens Deployment Guide

This guide covers everything you need to push your project to GitHub and deploy it for production use. Your application is already fully containerized and structurally deployment-ready!

> [!NOTE]
> We recently optimized the build by adding an ignored file list (`.dockerignore`) for the frontend. Your `.gitignore` and `docker-compose.yml` are perfectly configured.

---

## Part 1: Pushing to GitHub

Because we are checking in the trained model (`model.pkl` is ~750KB, well within GitHub's 100MB limit) and avoiding heavy tracked directories, you simply need to initialize your git repository and push.

1. **Initialize Git (if not already done)**
   Open your terminal in the `RiskLens` project root and run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Production-ready MVP implementation"
   ```

2. **Create a Repository on GitHub**
   * Go to [GitHub](https://github.com/new).
   * Enter your repository name (e.g., `RiskLens`).
   * Keep it Public or Private based on your preference.
   * Do not initialize with a README, .gitignore, or license (you already have these).

3. **Push the Code**
   Run the commands GitHub gives you. It will look like this:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/RiskLens.git
   git push -u origin main
   ```

---

## Part 2: Deployment via Docker (Locally or on a Server)

The easiest and most robust way to deploy RiskLens is through Docker Compose. This runs your robust Flask Waitress backend parallel to your Next.js frontend.

### Prerequisites (For the Hosting Server)
- [Docker Desktop](https://www.docker.com/products/docker-desktop) installed (if hosting on your own PC) or Docker Engine installed on a Linux VPS (like AWS EC2, DigitalOcean Droplet, Linode).
- Git installed (to pull your repository).

### Deployment Steps

1. **Clone the Repository on the Server**
   ```bash
   git clone https://github.com/YOUR_GITHUB_USERNAME/RiskLens.git
   cd RiskLens
   ```

2. **Set up Production Credentials (Optional but recommended)**
   Open the `docker-compose.yml` file and update the `SECRET_KEY` under the backend environment from `risklens-prod-change-me` to a secure, random string. This is used by Flask for securely signing session data.

3. **Build and Spin Up the Containers**
   Run the following terminal command at the root of the project:
   ```bash
   docker compose up --build -d
   ```
   > [!TIP]
   > The `-d` flag runs the containers in detached mode, meaning they will continue running in the background even if you close the terminal.

4. **Verify Deployment**
   * **Frontend:** Once started, visit `http://localhost:3000` (or `http://YOUR_SERVER_IP:3000`).
   * **Backend Healthcheck:** Visit `http://localhost:5000/health` (or server IP) to ensure the API is running correctly. Waitress is actively listening holding production traffic! 

### How to Stop or Restart the Server
If you need to stop the application:
```bash
docker compose down
```
To view live logs from your application to see outputs running in production:
```bash
docker compose logs -f
```

---

## 🏗 Why this Architecture is "Production-Ready"

* **Frontend Optimization:** The Next.js image uses a feature called `standalone` builds. Rather than copying 300MB+ node_modules folders, Docker only builds the ~30MB binaries essential to run your site natively.
* **Backend Robustness:** Instead of using the native Flask server (`app.run()`), your Dockerfile invokes `serve.py` which wraps your application in Waitress—a production-grade WSGI server suited for Windows/Linux environments capable of concurrent connections.
* **Network Isolation:** Docker Compose handles the internal networking smoothly without risking CORS policies when deployed correctly.

Enjoy deploying RiskLens!
