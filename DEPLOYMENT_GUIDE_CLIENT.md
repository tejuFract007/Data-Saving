# 🚀 Step-by-Step Guide to Deploy "Data Saver" for Your Client

This guide will help you put your application "Live" on the internet so your client can access it from their browser (Mobile or Laptop) without installing anything.

We will use **Render.com** because it is free and easy to use for Node.js applications.

---

## ⚠️ CRITICAL: Database & Data Safety
Since you are using **SQLite** (a file-based database), here is the rule for "Free" hosting:
*   **The Issue**: Free cloud servers "sleep" when not used. When they wake up, they might revert to the original file, meaning **new records could be lost** after a restart.
*   **The Solution**:
    1.  **For a Demo tomorrow**: The method below is perfect. Data will stay as long as the server is running.
    2.  **For Real Long-Term Use**: You should upgrade to a paid plan (~$7/month) on Render to add a "Persistent Disk", OR switch to a cloud database (like PostgreSQL).
    *   *Recommendation*: For tomorrow's meeting, use the steps below. It works perfectly for showing the app.

---

## Step 1: Put Your Code on GitHub
You need to upload your code to GitHub so Render can access it.

1.  **Create a Repository**: Go to [GitHub.com/new](https://github.com/new) and name it `data-saver-app`.
2.  **Push Your Code**:
    Run these commands in your project terminal (VS Code):
    ```bash
    git init
    git add .
    git commit -m "Final version for client"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/data-saver-app.git
    git push -u origin main
    ```
    *(Replace `YOUR_USERNAME` with your actual GitHub username)*.

---

## Step 2: Deploy on Render.com
1.  **Sign Up/Login**: Go to [dashboard.render.com](https://dashboard.render.com/) and log in with your GitHub account.
2.  **New Service**: Click **"New +"** and select **"Web Service"**.
3.  **Connect Repo**: Find your `data-saver-app` in the list and click **"Connect"**.
4.  **Configure Settings**:
    *   **Name**: `client-data-saver` (or any unique name)
    *   **Region**: Singapore (or nearest to you)
    *   **Branch**: `main`
    *   **Root Directory**: (Leave blank)
    *   **Runtime**: `Node`
    *   **Build Command**: `npm install && npm run build`
    *   **Start Command**: `npm start`
    *   **Plan**: Select **Free**.
5.  **Deploy**: Click **"Create Web Service"**.

---

## Step 3: Wait & Verify
1.  Render will verify your code and start building. This takes about **2-5 minutes**.
2.  Watch the logs. You should see:
    *   `Database synchronized successfully.`
    *   `Server is running on...`
3.  Once finished, you will see a green **"Live"** badge.
4.  Standard URL: `https://client-data-saver.onrender.com` (Your specific URL is at the top left).

---

## Step 4: Deliver to Client
Send this URL to your client. They can open it on their phone or laptop.

**Message template:**
> "Here is the live link to the Data Saver application: [LINK]
> You can add records, view the list, and export data directly from here.
> Please note: This is a demo server."

---

## ✅ Checklist for "100% Working"
- [ ] Code pushed to GitHub?
- [ ] Build Command is EXACTLY `npm install && npm run build`?
- [ ] Start Command is EXACTLY `npm start`?
- [ ] You see "build successful" in Render logs?

That's it! Your client can now use the app live.
