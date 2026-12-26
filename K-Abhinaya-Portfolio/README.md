# K Abhinaya — Personal Portfolio Website

A modern, responsive personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for **K Abhinaya**, a 2nd-year B.Tech CSE (Artificial Intelligence & Machine Learning) student at Kuppam Engineering College.

## Folder Structure

```text
K-Abhinaya-Portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── favicon.svg
│   ├── portfolio-preview.svg
│   └── profile-avatar.svg
├── assets/
│   └── README.md
└── README.md
```

## Features

- **Premium Dark Theme** (black/navy base with purple and cyan highlights)
- **Dark / Light Mode Toggle** saved automatically in `localStorage`
- **Responsive Navigation Bar** with active-section scroll spy and mobile drawer
- **Hero Section** with animated typing subtitle, stylized `KA` monogram card, `profile.py` summary card, and social buttons
- **About Section** with learning pillars and a structured profile snapshot
- **Animated Skill Cards** for **C** and **Python** with pointer spotlight glow and animated progress bars
- **Honest Project Showcase** featuring category filters (`All`, `Web`, `C`, `Python`), details modal, this live portfolio, and clearly labeled upcoming project slots (no invented projects or achievements)
- **Education Timeline** highlighting B.Tech CSE (AI & ML) at Kuppam Engineering College (2nd Year, Expected Graduation: 2029)
- **Contact Section** with one-click email copy, GitHub & LinkedIn buttons, and a validated contact form that opens your default email app or copies the drafted message
- **Accessibility & Performance**: semantic HTML5, skip link, keyboard `Escape` support, ARIA attributes, and `prefers-reduced-motion` support

## How to Preview Locally

### Option 1: Open directly
1. Open the `K-Abhinaya-Portfolio` folder.
2. Double-click `index.html` to open it in your web browser.

### Option 2: VS Code Live Server (recommended)
1. Open `K-Abhinaya-Portfolio` in VS Code.
2. Install the **Live Server** extension by Ritwick Dey.
3. Right-click `index.html` and click **Open with Live Server**.

### Option 3: Python Local Server
From inside the `K-Abhinaya-Portfolio` folder, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## Before Publishing — Quick Checklist

- **Double-check Email**: This site uses `kuchapuabhinayaabhinaya@gmail.com` (from your `mailto:` link). Verify whether that matches your exact Gmail address (your prompt displayed `abhiaya` in one place and `abhinaya` in the `mailto:` link).
- **Double-check LinkedIn URL**: Real LinkedIn profile URLs do not contain spaces. Open your LinkedIn profile in a browser, copy the exact URL from the address bar, and replace `https://www.linkedin.com/in/kuchapu%20abhinaya%20Abhinaya-7578b5455` in `index.html`.
- **Add your photo (optional)**: Place a photo in `images/` and update the `<img>` `src` inside `.avatar-frame` in `index.html`.
- **Add future projects**: Duplicate a `.project-card` block in `index.html` as you publish real C, Python, and AI/ML repositories on GitHub.
- **Add your resume (optional)**: Save your PDF inside `assets/` and add a download button linking to `assets/your-resume.pdf`.

## GitHub Repository Setup & GitHub Pages Deployment

1. **Create a GitHub repository**
   - Sign in at [github.com](https://github.com/kuchapuabhinayaabhinaya-dot).
   - Click **New repository** (`+` icon in the top right).
   - Name it `K-Abhinaya-Portfolio` (or `kuchapuabhinayaabhinaya-dot.github.io` to host at your root GitHub Pages URL).
   - Set visibility to **Public** and leave **Add a README** unchecked.
   - Click **Create repository**.

2. **Push your files**
   Open a terminal inside the `K-Abhinaya-Portfolio` folder and run:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website commit"
   git branch -M main
   git remote add origin https://github.com/kuchapuabhinayaabhinaya-dot/K-Abhinaya-Portfolio.git
   git push -u origin main
   ```

   *(If you don't want to use Git from the terminal, you can also click **uploading an existing file** on your empty GitHub repo page and drag the contents of `K-Abhinaya-Portfolio/` into it, preserving the `css/`, `js/`, `images/`, and `assets/` folders.)*

3. **Enable GitHub Pages**
   - Open your repository on GitHub.
   - Go to **Settings** → **Pages** (in the left sidebar).
   - Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
   - Select Branch: `main` and Folder: `/ (root)`.
   - Click **Save**.

4. **View your live site**
   - Wait 1–2 minutes and refresh the **Pages** settings page.
   - Your portfolio will be live at:
     `https://kuchapuabhinayaabhinaya-dot.github.io/K-Abhinaya-Portfolio/`
     *(or `https://kuchapuabhinayaabhinaya-dot.github.io/` if you named the repository `kuchapuabhinayaabhinaya-dot.github.io`).*
