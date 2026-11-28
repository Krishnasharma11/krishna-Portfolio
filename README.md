# Krishna Sharma — Portfolio Website (Google Veo & Project Gemini Aesthetic)

An ultra-modern, interactive static portfolio designed for **Krishna Sharma**, positioned as a **Technical Business Analyst & Analytics Engineer**.

## 🌟 Key Features

- **Google Veo & Gemini Dark Theme**: Deep obsidian canvas, bioluminescent glowing aurora mesh, glassmorphic frosted panels, and dynamic stardust particle canvas.
- **Interactive Gemini Copilot Bar**: Built-in client-side prompt assistant ("Ask Krishna's Portfolio") with quick suggestion chips and dynamic typing response simulation.
- **Live Business Analytics Visualizer**: Interactive Chart.js dashboard simulating Krishna's Sales Data Dashboard project with real-time KPI recalculation, dimension filters, and automated executive takeaways.
- **Full Resume Representation**:
  - 5 Flagship Projects (Sales Data Dashboard, Student Performance Predictor, FastAPI Task Manager, LeetCode Clone, Cakerunner)
  - Interactive project case study modal drawer
  - 5 Categorized Skill Domains
  - Professional Experience Timeline (Learning Routes Pvt. Ltd. & Epsilon Pvt. Ltd.)
  - Education & Certifications (AWS Cloud Academy, Red Hat OpenShift, MERN, C++)
- **Zero-Dependency Static Build**: Pure HTML5, Tailwind CSS (via CDN), Lucide Icons, and vanilla JavaScript. No complex build step or node server required.

---

## 🚀 How to Deploy to GitHub Pages

GitHub Pages serves static sites directly from a Git repository.

### Option A: Standard GitHub Pages (Public Repository)
1. Initialize Git in the `portfolio` directory (or push this directory to a new GitHub repo):
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial commit of Krishna Sharma portfolio"
   ```
2. Create a new repository on [GitHub](https://github.com/new) named `krishnasharma.github.io` (or any repository name like `portfolio`).
3. Link and push your code:
   ```bash
   git branch -M main
   git remote add origin https://github.com/Krishnasharma11/krishna-Portfolio.git
   git push -u origin main
   ```
4. On GitHub, navigate to **Settings** → **Pages**:
   - Source: Deploy from a branch
   - Branch: `main` / `/ (root)`
   - Click **Save**.
5. Your portfolio will be live at: `https://krishnasharma11.github.io/krishna-Portfolio/`

---

### Option B: Private Repository Deployment (Free on Cloudflare Pages or Vercel)
If you want to keep your GitHub repository **private** without paying for GitHub Pro:

#### Using Cloudflare Pages (100% Free for Private Repos):
1. Push your `portfolio` repository to GitHub as a **Private** repo.
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create application** → **Pages**.
3. Select **Connect to Git** and choose your private repository.
4. Set Build Settings:
   - Framework preset: `None`
   - Build command: *(leave blank)*
   - Build output directory: `.` (or `portfolio`)
5. Click **Save and Deploy**. Cloudflare gives you a fast global URL like `krishna-portfolio.pages.dev` with free SSL!

#### Using Vercel (100% Free for Private Repos):
1. Push your repository to GitHub as a **Private** repo.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New...** → **Project**.
3. Import your private repository.
4. Leave build settings as default (static) and click **Deploy**.
5. Your site is live instantly on a custom `.vercel.app` domain.

---

## 🛠️ How to Customize Your Details

All personal info, links, and content are centralized in **[`data.js`](./data.js)**:
- To update your LinkedIn or GitHub links, edit `PORTFOLIO_DATA.personal.socials`.
- To update email or phone, edit `PORTFOLIO_DATA.personal.email`.
- To add or modify projects, edit the `PORTFOLIO_DATA.projects` array.
- To customize the Copilot's answers, update the `PORTFOLIO_DATA.copilotQA` list.
