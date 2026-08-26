# ☢️ Nuclear Impact Simulator

### An interactive educational visualization for exploring hypothetical blast-impact scenarios

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge\&logo=vite\&logoColor=white)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-3D-black?style=for-the-badge\&logo=three.js\&logoColor=white)](https://threejs.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-Educational-blue?style=for-the-badge)](#-license--disclaimer)

---

## 🌐 Live Demo

🚀 **[Open Nuclear Impact Simulator](https://nuclear-impact-simulator.vercel.app/)**

---

## 📖 About the Project

**Nuclear Impact Simulator** is an interactive web-based visualization project created for **educational, programming, and scientific-visualization purposes**.

The application provides a visual interface for exploring **hypothetical scenarios** involving different blast parameters and geographical locations.

Rather than presenting itself as a real-world prediction system, the project focuses on demonstrating how modern web technologies can be used to transform numerical inputs and simulation concepts into an intuitive interactive experience.

> **The goal is visualization and learning — not real-world prediction or operational analysis.**

---

## ✨ Highlights

### 🗺️ Interactive Geographic Visualization

Explore hypothetical scenarios through an interactive map-based interface.

### 🌍 Location-Based Interaction

Select or interact with geographical locations to visualize scenario parameters.

### 🧊 3D Visualization

Uses modern 3D rendering technologies to create an immersive representation of simulation concepts.

### 🎛️ Interactive Controls

Experiment with configurable parameters and immediately observe changes in the visualization.

### ⚡ Smooth Animations

Uses animation libraries to create responsive transitions and improve the overall user experience.

### 📱 Modern Interface

Designed as a responsive web experience with a focus on clarity, interaction, and visual feedback.

---

## 🖼️ Preview

<!-- Replace the path below with your actual screenshot filename -->

<img src="./src/assets/nuclear-impact-preview.jpeg" alt="Nuclear Impact Simulator Preview" width="100%">

---

## 🧠 How It Works

The application follows a simple interactive visualization pipeline:

```text
                 ┌─────────────────────┐
                 │     User Input      │
                 │  Scenario Settings  │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │   Parameter Model   │
                 │   & Calculations    │
                 └──────────┬──────────┘
                            │
                            ▼
             ┌────────────────────────────┐
             │     Visualization Layer    │
             │                            │
             │   🗺️ Maps   🧊 3D Scene    │
             └──────────────┬─────────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │ Interactive Output  │
                 │   & Visual Feedback  │
                 └─────────────────────┘
```

The project is designed around the idea of **input → model → visualization → interaction**.

---

## 🛠️ Technology Stack

### Frontend

* **React**
* **JavaScript**
* **HTML5**
* **CSS**

### Build Tool

* **Vite**

### 3D & Visualization

* **Three.js**
* **React Three Fiber**
* **@react-three/drei**

### Maps

* **Google Maps integration**
* **@vis.gl/react-google-maps**

### Animation

* **GSAP**

### Icons & UI

* **Lucide React**

### Code Quality

* **ESLint**

---

## 📂 Project Structure

```text
Nuclear-Impact-Simulator/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── ...
│   └── ...
│
├── .env
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── SECURITY.md
└── README.md
```

> The exact component structure may evolve as the project continues to develop.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

* [Node.js](https://nodejs.org/)
* npm
* Git

### 1. Clone the repository

```bash
git clone https://github.com/ratn7921/Nuclear-Impact-Simulator.git
```

### 2. Enter the project

```bash
cd Nuclear-Impact-Simulator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file if the application requires environment-specific configuration.

**Never commit private API keys or secrets to GitHub.**

Example:

```env
VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
```

### 5. Start the development server

```bash
npm run dev
```

The application will be available through the local Vite development server.

---

## 📦 Available Scripts

```bash
npm run dev
```

Starts the development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run preview
```

Previews the production build locally.

```bash
npm run lint
```

Runs ESLint to check the codebase.

---

## 🎯 Learning Objectives

This project was created to explore and strengthen practical skills in:

* React application architecture
* Interactive UI development
* Geographic visualization
* 3D web development
* Mathematical visualization concepts
* API integration
* State management
* Animation and interaction design
* Responsive frontend development
* Environment-variable management
* Modern JavaScript development

---

## 🔬 Educational Perspective

The project can also be viewed as a small experiment in **scientific visualization**.

A major challenge in scientific computing is translating abstract numerical models into visual representations that people can understand.

This project explores that idea through:

```text
Numerical / Conceptual Model
            ↓
       Data / Parameters
            ↓
     Visual Representation
            ↓
      Human Interaction
            ↓
       Understanding
```

The project therefore focuses on the **software engineering and visualization side of simulation**, rather than claiming to reproduce classified, military, or operational nuclear-effects models.

---

## ⚠️ Safety, Accuracy & Responsible Use

This application is a **fictionalized educational visualization**.

It should **not** be used for:

* Real-world emergency planning
* Operational decision-making
* Military planning
* Target selection
* Weapons development
* Damage prediction
* Public-safety decisions
* Professional scientific or engineering analysis

The visualizations and calculations are provided for **learning and demonstration purposes only** and should not be interpreted as authoritative predictions of actual nuclear events or their consequences.

Real-world nuclear effects depend on many complex physical, environmental, atmospheric, geographical, structural, and other factors that cannot be represented reliably by a simple educational web application.

---

## ⚖️ License & Disclaimer

Copyright and ownership of the **original source code created for this project** belong to the project author, except where third-party libraries, APIs, assets, trademarks, or other external materials are involved.

This project does **not claim ownership of third-party technologies, trademarks, APIs, datasets, imagery, or other copyrighted material** used by or displayed through the application.

All third-party names, trademarks, logos, and intellectual property remain the property of their respective owners.

This project is an **independent educational software project** and is not affiliated with, endorsed by, sponsored by, or officially associated with any government agency, military organization, nuclear organization, defense contractor, or other institution.

---

## 🔐 Security

Security-related information and responsible vulnerability reporting are documented separately in:

**[SECURITY.md](./SECURITY.md)**

Please do not publicly disclose sensitive credentials, API keys, or other private information through issues or pull requests.

---

## 🧑‍💻 Author

### Ratnakar Yadav

Developer interested in:

* Software Engineering
* Data Analytics
* Artificial Intelligence
* Machine Learning
* Scientific Visualization
* Interactive Web Applications

GitHub: **[@ratn7921](https://github.com/ratn7921)**

---

## ⭐ Why I Built This

> I built this project to explore how software engineering, visualization, maps, animation, and interactive interfaces can turn complex simulation concepts into something people can explore visually.

It is primarily a **learning project** and an experiment in building interactive scientific-style interfaces with modern web technologies.

---

## 📌 Project Status

🟢 **Active Learning Project**

The project may continue to evolve with improvements to:

* UI/UX
* Visualization
* Performance
* Accessibility
* Code architecture
* Educational explanations

---

## ❤️ Acknowledgements

This project makes use of open-source technologies and developer tools that make modern web development possible.

Special thanks to the maintainers and contributors of the libraries used in this project.

---

<div align="center">

### ☢️ Built for learning. Visualized for understanding. 🚀

**If you found this project interesting, consider giving the repository a ⭐**

</div>
