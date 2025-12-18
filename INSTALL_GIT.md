# Install Git - Quick Guide

## Step 1: Download Git

1. **Go to**: https://git-scm.com/download/win
2. The download will start automatically
3. Save the file (it will be something like `Git-2.x.x-64-bit.exe`)

## Step 2: Install Git

1. **Double-click** the downloaded `.exe` file
2. Click **"Next"** through all the installation screens
3. **Use default settings** (recommended)
4. Click **"Install"**
5. Wait for installation to complete
6. Click **"Finish"**

## Step 3: Restart Your Terminal

**IMPORTANT**: After installation, you MUST:
1. **Close** your current PowerShell/Command Prompt window
2. **Open a NEW** PowerShell or Command Prompt window
3. This is required for Git to be recognized

## Step 4: Verify Installation

In your NEW terminal window, type:
```powershell
git --version
```

You should see: `git version 2.x.x` (or similar)

If you see this, Git is installed correctly! ✅

---

## Step 5: Upload to GitHub

Once Git is installed and verified, come back and run these commands:

```powershell
# Navigate to your project folder
cd "D:\Intel Projects\RFID DUMF\Coding file"

# Initialize Git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Assisted Worker Protection System Dashboard"

# Add your GitHub repository (using your actual URL)
git remote add origin https://github.com/mqasaimah/RFID-DTMF-worker-protection-system.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

**Note**: When you run `git push`, you'll be asked for:
- **Username**: `mqasaimah`
- **Password**: Use a Personal Access Token (not your GitHub password)

---

## Need Help Creating a Personal Access Token?

1. Go to: https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Name it: "RFID Project"
4. Select expiration (90 days recommended)
5. Check ✅ **`repo`** scope
6. Click **"Generate token"**
7. **COPY THE TOKEN** (you won't see it again!)
8. Use this token as your password when pushing

---

## After Installation Checklist

- [ ] Git downloaded
- [ ] Git installed
- [ ] Terminal/PowerShell restarted
- [ ] `git --version` works
- [ ] Ready to upload!
