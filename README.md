# Priyadarshi Edutech — Mission RRB JE CE

**Gamified V4.3 · Daily Motivation Edition**

A standalone browser-based Civil & Allied Engineering preparation portal for RRB JE, with notes, PYQ practice, performance tracking, study tools, weightage-based missions, XP and daily motivational quotes.

## Run locally

Open `index.html` in a modern browser. For consistent browser storage behavior, serve the folder using `python -m http.server 8000` and visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a public GitHub repository named `rrb-je-ce`. Do not initialize it with a README, license or gitignore if pushing this package into an empty repository.
2. Extract this ZIP. Open Git Bash or a terminal in the extracted folder (the folder containing `index.html`). Install Git first if necessary.
3. Run the commands below, replacing `YOUR-USERNAME` with your GitHub username.

```bash
git init
git add .
git commit -m "Launch RRB JE CE Gamified V4.3"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/rrb-je-ce.git
git push -u origin main
```

4. In the repository, open Settings → Pages. Under Build and deployment choose Deploy from a branch, select `main` and `/ (root)`, then Save.
5. Wait for the deployment to succeed. The expected address is `https://YOUR-USERNAME.github.io/rrb-je-ce/`.

**Important:** The HTML is about 32.7 MB (31.1 MiB), above GitHub's 25 MiB browser-upload limit. Use Git or GitHub Desktop instead of the website's Upload files button. The ZIP must be extracted; uploading the ZIP itself will not publish the site.

## Package contents

- `index.html` — unchanged V4.3 standalone portal
- `README.md` — this guide
- `.nojekyll` — serves the static site without Jekyll processing

## Data and limitations

Progress is browser-local; it is not an account-based cloud sync service. Back up progress using the portal's export function where available. A new hosting origin may not inherit local-file progress. The package does not configure a custom domain or modify the existing Priyadarshi Edutech site. Review rights to distribute all embedded educational material before making the repository public. Live deployment and browser testing have not been performed as part of packaging.

Copyright @ Dipanshu Priyadarshi 2026
