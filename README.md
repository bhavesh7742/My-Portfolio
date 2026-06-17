# Bhavesh Kumar — Personal Developer Portfolio

A modern, responsive, and performance-optimized single-page portfolio website for Bhavesh Kumar, designed for clean presentation and fast loading times on static hostings like Vercel.

## 📁 Folder Structure

```text
portfolio/
├── index.html           # Main HTML structure with semantic elements & SEO tags
├── css/
│   └── style.css        # Modular CSS stylesheet (custom variables, dark theme, animations)
├── js/
│   └── main.js          # Interactive JavaScript logic (scrolling, typing, form helper)
├── assets/
│   ├── favicon.svg      # Dynamic SVG Monogram Favicon
│   └── Bhavesh_Kumar_Resume.pdf   # [Placeholder] Replace with your actual resume PDF
└── README.md            # Project description & Vercel deployment instructions
```

## ✨ Features Implemented

1. **Hero Section**: Monogram header, interactive typing text cycle for your roles, and download resume/social buttons.
2. **About Me**: Detailing your BE in Information Technology from MBM University, your internship at HashedBit Innovation, and your GATE 2026 prep.
3. **Interactive Skills Matrix**: Clean cards with SVG icons showing C++, Python, Javascript, React, MERN stack components, Git, and REST APIs.
4. **Kanban Project Card**: Visual CSS interactive browser preview illustration mimicking your *Application Log* project Kanban view.
5. **Interactive Contact Form**: Frontend mock validation and submission animation with success/error status messages.
6. **Polished Micro-Interactions**: Smooth scrolling, active navigation item highlighting, scrolling fade-in effects, hover effects, and a back-to-top button.

---

## 🚀 Deployment Instructions for Vercel

This is a clean, static site containing only plain HTML, CSS, and JS. It requires **no build step** and is 100% ready to be deployed to Vercel instantly.

### Method 1: Deploy with Vercel CLI (Fastest)

1. Open a terminal inside the project directory (`portfolio/`).
2. Install the Vercel CLI globally if you haven't already:
   ```bash
   npm install -g vercel
   ```
3. Run the deployment command:
   ```bash
   vercel
   ```
4. Follow the command-line prompts:
   - **Set up and deploy?** Yes
   - **Which scope?** (Select your personal workspace)
   - **Link to existing project?** No
   - **Project Name:** `bhavesh-portfolio`
   - **In which directory is your code located?** `./`
   - **Want to override settings?** No (Vercel automatically detects static HTML settings)
5. Done! Your site is live! Run `vercel --prod` to deploy to production.

### Method 2: Deploy via GitHub Integration (Recommended for continuous deployment)

1. Create a new repository on your GitHub account (e.g., `bhavesh-portfolio`).
2. Push your files to your new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/bhavesh7742/bhavesh-portfolio.git
   git push -u origin main
   ```
3. Log in to [Vercel](https://vercel.com).
4. Click **Add New...** -> **Project**.
5. Select your GitHub repository `bhavesh-portfolio` and click **Import**.
6. Under **Build & Development Settings**, leave everything as default (since it is a static website, it does not need a build command).
7. Click **Deploy**.
8. Every time you push updates to GitHub, Vercel will automatically rebuild and deploy your changes.

---

## 🛠 Customization Tips

* **Replacing the Resume**: Save your resume in PDF format, rename it to `Bhavesh_Kumar_Resume.pdf`, and place it in the `assets/` folder to replace the placeholder.
* **Adding new projects**: Duplicate the article block with class `project-card` in `index.html` to add new project details.
