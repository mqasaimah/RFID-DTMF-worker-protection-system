# Step-by-Step Guide: Uploading to GitHub

## Prerequisites: Install Git

### Step 1: Download and Install Git
1. Go to: https://git-scm.com/download/win
2. Download the latest version for Windows
3. Run the installer
4. Use default settings (click "Next" through the installation)
5. After installation, restart your terminal/command prompt

### Step 2: Verify Git Installation
Open PowerShell or Command Prompt and type:
```bash
git --version
```
You should see something like: `git version 2.x.x`

---

## Uploading Your Project to GitHub

### Step 1: Create a GitHub Account (if you don't have one)
1. Go to: https://github.com
2. Click "Sign up"
3. Follow the registration process

### Step 2: Create a New Repository on GitHub
1. Log in to GitHub
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in:
   - **Repository name**: `rfid-worker-protection-system` (or your preferred name)
   - **Description**: "Assisted Worker Protection System - Radio Frequency Operations Dashboard"
   - Choose **Public** or **Private**
   - **DO NOT** check "Initialize this repository with a README"
   - **DO NOT** add .gitignore or license
5. Click **"Create repository"**

### Step 3: Initialize Git in Your Project Folder

Open PowerShell or Command Prompt and navigate to your project:

```powershell
cd "D:\Intel Projects\RFID DUMF\Coding file"
```

Then run these commands one by one:

#### 3.1: Initialize Git Repository
```bash
git init
```

#### 3.2: Add All Files
```bash
git add .
```

#### 3.3: Create First Commit
```bash
git commit -m "Initial commit: Assisted Worker Protection System Dashboard"
```

### Step 4: Connect to GitHub and Push

#### 4.1: Add GitHub Remote Repository
Replace `YOUR_USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/rfid-worker-protection-system.git
```

#### 4.2: Rename Branch to Main (if needed)
```bash
git branch -M main
```

#### 4.3: Push to GitHub
```bash
git push -u origin main
```

**Note**: You'll be prompted for your GitHub username and password. 
- For password, use a **Personal Access Token** (not your GitHub password)
- To create a token: GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token

---

## Complete Command Sequence (Copy & Paste)

After installing Git, open PowerShell in your project folder and run:

```powershell
# Navigate to project folder
cd "D:\Intel Projects\RFID DUMF\Coding file"

# Initialize Git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Assisted Worker Protection System Dashboard"

# Add GitHub remote (REPLACE YOUR_USERNAME with your actual GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/rfid-worker-protection-system.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## Creating a Personal Access Token (for password)

1. Go to GitHub.com → Click your profile picture → **Settings**
2. Scroll down → **Developer settings**
3. Click **Personal access tokens** → **Tokens (classic)**
4. Click **Generate new token** → **Generate new token (classic)**
5. Give it a name: "RFID Project"
6. Select expiration (30 days, 90 days, or no expiration)
7. Check these scopes:
   - ✅ `repo` (Full control of private repositories)
8. Click **Generate token**
9. **COPY THE TOKEN IMMEDIATELY** (you won't see it again!)
10. Use this token as your password when pushing

---

## Future Updates (After Initial Upload)

When you make changes and want to update GitHub:

```bash
git add .
git commit -m "Description of your changes"
git push
```

---

## Troubleshooting

### If you get "fatal: not a git repository"
- Make sure you're in the correct folder
- Run `git init` first

### If you get authentication errors
- Use Personal Access Token instead of password
- Make sure token has `repo` scope

### If you get "remote origin already exists"
- Remove it first: `git remote remove origin`
- Then add again: `git remote add origin https://github.com/YOUR_USERNAME/repo-name.git`

---

## Files Included in Repository

Your repository will include:
- ✅ `index.html` - Main dashboard HTML
- ✅ `styles.css` - All styling
- ✅ `script.js` - JavaScript functionality
- ✅ `GITHUB_UPLOAD_GUIDE.md` - This guide

**Note**: The `RFID.txt` file (if empty) will also be included.

---

## Optional: Create a README.md

After uploading, you can create a README.md file on GitHub or locally:

```markdown
# Assisted Worker Protection System

A conceptual prototype web application for visualizing an Assisted Worker Protection System based on Radio Frequency (RFID + DTMF) communication.

## Features

- Real-time responder tracking via RFID signals
- Emergency vehicle monitoring with frequency pattern recognition
- Traffic signal override system
- Operations map visualization
- Emergency alerts and priority signal processing

## Technology

- HTML5
- CSS3 (Dark Mode Theme)
- Vanilla JavaScript

## Usage

Simply open `index.html` in a web browser. All data is simulated for demonstration purposes.

## Color Scheme

- Primary Beige: #e7d3a8
- Emergency Red: #ef4444 (emergency situations only)
- Success Green: #4ade80
- Warning Yellow: #fbbf24
```

Then commit it:
```bash
git add README.md
git commit -m "Add README.md"
git push
```
