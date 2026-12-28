# Bipul: portfolio website

## 1. Add your details
Replace every text in [brackets], and replace `your-username` in all files.

## 2. Save contact messages in Google Sheets
1. Create a Google Sheet. In row 1 type: Date, Name, Email, Subject, Message.
2. Open Extensions > Apps Script, paste `google-apps-script/Code.gs`, and save.
3. Click Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Allow the permissions.
4. Copy the URL ending in `/exec` into `SCRIPT_URL` in `js/main.js`.

If you change the script later: Deploy > Manage deployments > Edit > New version.

## 3. Publish with GitHub Pages
Create an empty public repository named `your-username.github.io`, then run inside this folder:

    git init
    git add .
    git commit -m "Add portfolio website"
    git branch -M main
    git remote add origin https://github.com/your-username/your-username.github.io.git
    git push -u origin main

In the repository, open Settings > Pages and choose Deploy from a branch: `main`, `/ (root)`.
Your site: https://your-username.github.io
