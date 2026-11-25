# Naveen's Personal Portfolio Website

A premium, modern portfolio website for **Naveen** — an undergraduate engineering student building at the intersection of **Robotics**, **Computer Vision**, **AI/ML**, and **Financial Market Dynamics**.

![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20Vite%20%7C%20TailwindCSS-06b6d4?style=flat-square)
![Status](https://img.shields.io/badge/Status-Learning%20%26%20Building-10b981?style=flat-square)

---

## ⚡ Core Sections & Features

1. **Sticky Top Navigation**
   - Telemetry status badge (`● Currently learning & building`).
   - Smooth scrolling with active section indicator.
   - Fully responsive drawer navigation on mobile and tablet devices.

2. **High-Impact Hero Section**
   - Title: **NAVEEN**
   - Tagline: *"Building at the intersection of Robotics × AI × Computer Vision"*
   - Authentic student bio highlighting hands-on implementation and quantitative stock market interests.
   - Interactive Telemetry HUD with real-time modes:
     - `CV Stream`: HSV color filtering, centroid tracking, and FPS telemetry.
     - `ESP32 Bot`: Rover status, ultrasonic obstacle clearance, and dual motor PWM.
     - `ArUco Target`: Fiducial marker dictionary match and 3D pose vector projections.

3. **About Section**
   - Narrative of an implementation-first learner who builds physical circuits, writes computer vision pipelines, and analyzes system internals.
   - Core engineering philosophy: *Build to Understand*, *Honest Progression*, and *Cross-Disciplinary Curiosity*.

4. **Currently Exploring (4 Core Pillars)**
   - **ROBOTICS**: Hardware & Sensor Systems (ESP32, Arduino, L298N, ROS2 exploration).
   - **VISION**: Teaching Machines to See (OpenCV, HSV segmentation, ArUco markers).
   - **INTELLIGENCE**: AI / Machine Learning (Foundational mathematics, data pipelines).
   - **MARKET DYNAMICS**: Stock Market & Data Logic (Price action, risk-reward ratios, quantitative analysis).

5. **Skills Section**
   - Clear distinction between **"Working With"** (hands-on experience) and **"Currently Learning"** (active study).
   - Filter tabs: `All Skills`, `Working With`, `Currently Learning`.
   - Categories: Programming (Python, C, C++, Java), Robotics & Embedded, Computer Vision (OpenCV), AI/ML, Financial Markets, and Development Tools.

6. **Projects Section (Separated by Status)**
   - Filter tabs: `All Projects`, `Completed Projects`, `Currently Working On`.
   - **Completed Projects**:
     - *Obstacle Avoiding & Phone-Controlled Bot*: Started as an ultrasonic obstacle avoidance bot and evolved into an ESP32 wireless smartphone rover.
     - *Real-Time Color Object Detection & Tracking*: OpenCV webcam pipeline utilizing HSV color space, morphological cleanup, and centroid trajectory tracking.
     - *Gesture-Based Screen Brightness Controller*: Touchless monitor brightness adjustment through real-time webcam tracking.
     - *Data Structures & Algorithmic Practice*: Clean implementations of Linked Lists, Trees, and problem-solving in C/C++/Python.
   - **Currently Working On**:
     - *ArUco Marker Detection & Spatial Tracking*: Fiducial marker identification, dictionary decoding, and 3D camera pose estimation using OpenCV.
     - *Vision-to-Hardware Gesture Rover Bridge*: Mapping visual gesture commands into wireless telemetry packets for the ESP32 rover.
   - Modal deep-dive dialog for full implementation details, architectural concepts, and GitHub links.

7. **Learning in Public Timeline**
   - Progressive journey from C/C++ syntax to Data Structures, Arduino robotics, ESP32 wireless control, OpenCV vision pipelines, and present-day AI/ML & market analytics.

8. **GitHub Repositories Showcase**
   - Direct integration pointing to `https://github.com/Naveen7075678?tab=repositories`.
   - Pinned project repositories with language color indicators.

9. **Resume Section**
   - Interactive in-app resume viewer modal with structured academic, project, and skill highlights.
   - Print / Save as PDF capability.

10. **Contact Section & Final CTA**
    - *"Let's build something interesting."*
    - One-click copy email button for `prjapatnaveen37@gmail.com`.
    - Direct links to LinkedIn (`https://www.linkedin.com/in/naveen-parjapat-60a956377`), GitHub, and an integrated email composition form.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom dark cyber/lab color palette
- **Icons**: [Lucide React](https://lucide.dev/) + Custom SVG brand components
- **Configuration**: All personal data, projects, and skills are decoupled into `src/data/portfolioData.js`.

---

## 🚀 Development & Build Commands

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 📂 Project Structure

```
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Icons.jsx             # SVG icons (GitHub, LinkedIn)
│   │   ├── Navbar.jsx            # Sticky navigation with mobile drawer
│   │   ├── ProjectModal.jsx      # Detailed project modal viewer
│   │   └── SectionHeader.jsx     # Consistent section titles & badges
│   ├── data/
│   │   └── portfolioData.js      # Central source of truth for content
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Exploring.jsx
│   │   ├── GithubShowcase.jsx
│   │   ├── Hero.jsx
│   │   ├── Journey.jsx
│   │   ├── Projects.jsx
│   │   ├── Resume.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## ✏️ How to Update Portfolio Content

Simply open [portfolioData.js](file:///home/naveen/Java/src/data/portfolioData.js) to:
- Add or modify projects (mark as `status: "completed"` or `status: "in_progress"`).
- Update skills and their `"Working With"` / `"Currently Learning"` designation.
- Update contact links, resume paths, and bio information without touching UI components.
