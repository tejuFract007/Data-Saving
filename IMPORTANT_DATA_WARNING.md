# ⚠️ IMPORTANT: READ THIS BEFORE GIVING TO CLIENT

## Can the client use this forever?
**Yes, BUT there is a big risk with the "Free" version.**

### 🛑 The Danger (Data Loss)
You are using **SQLite** (a file database) on a **Free Render Server**.
1.  Free servers **"go to sleep"** when no one uses them for 15 minutes.
2.  When they wake up, **they reset**.
3.  **ALL RECORDS ADDED BY THE CLIENT WILL BE DELETED** and it will go back to the empty state.

### ✅ Good for:
*   Showing the client "Look, it works!"
*   Client testing it for 10-15 minutes.
*   Presentations.

### ❌ NOT Good for:
*   Real daily work.
*   Saving important business data.
*   (If the client saves 100 records today, tomorrow they will be GONE).

---

## 💡 How to make it "Permanent" (Real Production)

If the client wants to use this for **real work** (saving data forever), you have two options:

### Option 1: The "Easy" Way (Cost: ~$7/month)
*   In Render, upgrade your Web Service to **"Starter"** plan.
*   Add a **"Persistent Disk"**.
*   This saves the `database.sqlite` file forever, even if the server restarts.

### Option 2: The "Free" Way (Harder, takes 1 hour)
*   We must delete SQLite.
*   We must write code to connect to a **Cloud Database** (like **Neon** or **Supabase** - they have free tiers).
*   This keeps data forever for free, but requires changing your code.

### 📢 My Advice for NOW
Tell the client: 
> *"This is a DEMO server to show you the design and how it works. Any data you enter today will stay for a while, but might be reset tomorrow. Once you approve the app, we will move it to a 'Production Server' (Permanent Storage)."*
