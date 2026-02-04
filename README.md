# Professional AI Portfolio

![Portfolio Banner](https://via.placeholder.com/1200x600/050505/00f3ff?text=AI+%2B+Web3+Portfolio)

## 🚀 Overview
A stunning, high-performance personal portfolio website built with **Flask** and **Vanilla JavaScript**. This project features a unique **"Neon Synaptic Storm"** background—an interactive, holographic neural network simulation that reacts to mouse movement, symbolizing the convergence of Artificial Intelligence and Web3 technologies.

## ✨ Features
- **Interactive Neural Network Background**: A custom HTML5 Canvas animation featuring multi-colored neon nodes, energy pulses, and dynamic triangulation.
- **Vibrant Web3 Aesthetic**: Deep dark mode with Electric Cyan and Neon Purple accents, featuring glassmorphism cards and glowing UI elements.
- **Smooth Animations**: Staggered entrance animations, scroll-triggered reveals, and animated tooltips for the tech stack.
- **Responsive Design**: Fully optimized for desktops, tablets, and mobile devices.
- **Flask Backend**: Lightweight and efficient server-side rendering using Python.

## 🛠️ Tech Stack
- **Backend**: Python, Flask, Jinja2
- **Frontend**: HTML5, CSS3 (Variables, Flex/Grid), JavaScript (ES6+, Canvas API)
- **Deployment**: Configured for Vercel & Render (Gunicorn)
- **Design**: Web3/Cyberpunk inspired styling

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Somanshu-Jha/My-PortFolio.git
   cd My-PortFolio
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv .venv
   # Windows
   .\.venv\Scripts\activate
   # Mac/Linux
   source .venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the application:**
   ```bash
   python app.py
   ```
   Visit `http://127.0.0.1:5000` in your browser.

## 🚀 Deployment

### Option 1: Vercel
The project includes a `vercel.json` for seamless serverless deployment.
```bash
npx vercel --prod
```

### Option 2: Render
Includes a `Procfile` for deploying as a Gunicorn Web Service.
1. Connect repo to Render.
2. Build Command: `pip install -r requirements.txt`
3. Start Command: `gunicorn app:app`

## 🤝 Contact
**Somanshu Kumar Jha**  
AI & ML Engineer | Web3 Enthusiast  
[Twitter](https://x.com/Somanshu_Jha) | [GitHub](https://github.com/Somanshu-Jha)
