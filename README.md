# Md. Ruhul Amin — Personal Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live-Portfolio-0891b2?style=for-the-badge&logo=vercel&logoColor=white)](https://mdruhulamin18.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-ruhulamin18-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ruhulamin18)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Md.%20Ruhul%20Amin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/md-ruhul-amin-r018)

A modern, responsive, and animated personal portfolio for **Md. Ruhul Amin**, a Computer Science and Engineering student and aspiring Software Engineer. The website presents my profile, technical skills, education, experience, certifications, projects, and contact information in a polished single-page experience.

**Live Website:** [mdruhulamin18.vercel.app](https://mdruhulamin18.vercel.app)

---

## Overview

This portfolio is designed to communicate my professional profile clearly and provide a fast, accessible way for recruiters, collaborators, and developers to explore my work.

Key information includes:

- Professional introduction and CV preview in a new tab
- Technical skills and learning roadmap
- Academic background and practical experience
- Professional certifications and certificates
- Featured software projects with live demos and source code
- Direct email, WhatsApp, GitHub, and LinkedIn contact options
- EmailJS-powered contact form

---

## Features

- Fully responsive layout for mobile, tablet, and desktop devices
- Light and dark themes with persistent user preference
- Animated circular theme transition
- Smooth section animations powered by Framer Motion
- Category-based project filtering and detailed project modals
- Education, experience, skills, and certificate sections
- CV preview in a new browser tab
- Working contact form with EmailJS
- Success and error states for form submissions
- Floating WhatsApp and Back to Top actions
- Accessible navigation and semantic page structure

---

## Featured Projects

| Project | Description | Links |
| --- | --- | --- |
| **BhumiMitro** | Bilingual land record pre-verification and GIS platform | [GitHub](https://github.com/ruhulamin18/BhumiMitro) · [Live Demo](https://bhumi-mitro.vercel.app) |
| **Dhaka Smart City Corporation** | Bilingual municipal service and civic technology platform | [GitHub](https://github.com/ruhulamin18/dhaka-city-corporation) · [Live Demo](https://dhaka-city-corporation.vercel.app) |
| **AI GitHub Portfolio Analyzer** | Gemini AI-powered GitHub profile and repository analysis | [GitHub](https://github.com/ruhulamin18/ai-github-portfolio-analyzer) · [Live Demo](https://ai-github-portfolio-analyzer.vercel.app/) |
| **Alliance Sourcing BD** | B2B apparel sourcing and buying house platform | [GitHub](https://github.com/ruhulamin18/Alliance-Sourcing-BD) · [Live Demo](https://alliance-sourcing-bd-xi.vercel.app) |
| **Purabi Insurance Digital Portal** | Digital insurance quotation and claim management experience | [GitHub](https://github.com/ruhulamin18/purabi-insurance-portal) · [Live Demo](https://purabi-insurance-portal.vercel.app) |
| **GitHub Workspace** | GitHub profile, repository, and account exploration interface | [GitHub](https://github.com/ruhulamin18/github-workspace) · [Live Demo](https://github-workspace-ruhulamin18.vercel.app/) |
| **AAA Future-Edge** | Corporate HR and IT consulting platform | [GitHub](https://github.com/ruhulamin18/AAA-Future-Edge) · [Live Demo](https://aaa-future-edge-olive.vercel.app) |
| **Dhaka Metro Rail 3D Simulation** | Interactive MRT Line-6 simulation using C and OpenGL | [GitHub](https://github.com/ruhulamin18/MRT-6-Metro-Simulation) · [Video](https://www.youtube.com/watch?v=kjZAIXfnf2w) |
| **FrameCraft** | Searchable photography gallery with lightbox and slideshow features | [GitHub](https://github.com/ruhulamin18/CodeAlpha-image-gallery) · [Live Demo](https://framecraft-image-gallery.vercel.app) |
| **Parking Management System** | Vehicle entry, exit, and parking record management | [GitHub](https://github.com/ruhulamin18/ParkingManagementSystem) · [Live Demo](https://parkingmanagementsystem-n6wf.onrender.com/) |
| **Student Management System** | Web-based student records application with CRUD operations | [GitHub](https://github.com/ruhulamin18/Student-Management-System) |
| **DayList** | React task manager with categories, priorities, filtering, and persistence | [GitHub](https://github.com/ruhulamin18/To-Do-List) · [Live Demo](https://to-do-list-five-rust.vercel.app/) |

Additional project details are available on the [live portfolio](https://mdruhulamin18.vercel.app).

---

## Technology Stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, JavaScript, HTML5, CSS3 |
| Styling | Tailwind CSS 4, responsive design |
| Animation | Framer Motion |
| Routing | React Router |
| Icons | Lucide React, React Icons |
| Contact | EmailJS |
| Build Tool | Vite |
| Version Control | Git, GitHub |

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── certificates/              # Certificate PDFs
│   ├── images/projects/           # Project images
│   └── Ruhul_Amin_CV.pdf          # Downloadable CV
├── src/
│   ├── assets/                    # Logos and profile images
│   ├── components/                # Portfolio sections and reusable components
│   ├── pages/                     # Page-level components
│   ├── App.jsx                    # Theme state and application layout
│   ├── index.css                  # Global styles
│   └── main.jsx                   # React entry point
├── .env                           # Local EmailJS configuration
├── package.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- An EmailJS account for the contact form

### Installation

```bash
git clone https://github.com/ruhulamin18/Portfolio.git
cd Portfolio
npm install
```

### Environment Configuration

Create a `.env` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The contact form displays a configuration error when EmailJS credentials are missing. EmailJS public credentials are used directly in browser applications; do not add private secrets to client-side environment variables.

### Run Locally

```bash
npm run dev
```

The local development server runs at `http://localhost:3000`.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 3000 |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run clean` | Remove the generated `dist/` directory |

---

## Customization

### Projects

Project details are maintained in `src/components/Projects.jsx`.

Project card images are stored in `public/images/projects/`. Update the image or replace it while preserving the referenced filename to update a project card.

### CV

Replace `public/Ruhul_Amin_CV.pdf` to update the downloadable CV.

### Certificates

Certificate PDFs are stored in `public/certificates/`, while the certificate section is managed in `src/components/Certificates.jsx`.

### Theme

The selected theme is stored in browser local storage and applied through the Tailwind dark mode configuration in `src/App.jsx`.

---

## Contact

- **Email:** [mdruhulaminridoy18@gmail.com](mailto:mdruhulaminridoy18@gmail.com)
- **WhatsApp:** [+880 1572-965932](https://wa.me/8801572965932)
- **LinkedIn:** [md-ruhul-amin-r018](https://www.linkedin.com/in/md-ruhul-amin-r018)
- **GitHub:** [ruhulamin18](https://github.com/ruhulamin18)
- **Portfolio:** [mdruhulamin18.vercel.app](https://mdruhulamin18.vercel.app)

---

## Author

**Md. Ruhul Amin**  
Computer Science and Engineering Student  
Aspiring Software Engineer and Frontend Developer

If you find this project useful, consider giving the repository a star.
