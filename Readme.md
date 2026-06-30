#  📄 Resumeet AI : Resume Analyzer 

[View Live Now](https://img.shields.io/badge/Watch-LIVE-brightgreen?style=for-the-badge)(https://resumeet-ai.Onrender.com)

[![Python Version](https://img.shields.io/badge/python-3%2B-blue.svg)](https://www.python.org/)
[![Flask Framework](https://img.shields.io/badge/framework-Flask_3.1.3-purple.svg)](https://flask.palletsprojects.com/)
[![AI Integration](https://img.shields.io/badge/AI-Google_Gemini-pink.svg)](https://ai.google.dev/)
![PDF-parsing](https://img.shields.io/badge/parsing-PyPDF2-lightgrey.svg)

Resumeet AI is a sophisticated recruitment intelligence tool that bridges the gap between candidate profiles and job requirements. By leveraging Large Language Models (LLMs), it deconstructs complex resumes into actionable data points, providing recruiters and job seekers with a definitive "Match Score" and strategic improvement roadmap.

---

## ✨ Executive Features

Deep Contextual Analysis: Unlike traditional keyword-stuffing parsers, Resumeet understands the intent and seniority of experience relative to the Job Description.

Automated Gap Discovery: Instantly identifies missing technical and soft skills (Keywords) that are critical for ATS passing.

Strategic Improvement Roadmap: Provides candidates with high-impact, actionable tips to refine their profile for specific roles.

High-Fidelity PDF Parsing: Utilizes optimized extraction logic to handle complex multi-column resume layouts.

---

## 📸 Interface Preview

- The Command Center
    ![User-Interface](images/Resumeet_Home.jpg)

- Real-Time Intelligence
    ![Output](images/Resumeet_Result.jpg)
  
---

## 🛠️ The Tech Stack

- Brain	: Google Gemini Flash Latest (LLM)
- Backend :	Python / Flask
- Intelligence SDK : Google GenAI (Modern Client-First Architecture)
- Document Engine : PyPDF2
- Frontend : HTML5 / CSS3 (Responsive Dark Mode)

---

## ⚙️ Installation & Setup

### 1. Clone the repository
```
git clone https://github.com/yashrajkore/Resumeet.git
```

### 2. Establish Virtual Environment

- Generate the virtual environment
```
python -m venv venv
```

- Activate:
```
.\venv\Scripts\Activate.ps1
```

### 3. Install Dependencies

```
pip install -r requirements.txt
```

### 4. Create environment variable (.env file) and paste

```
GEMINI_API_KEY=your_gemini_api_key
FLASK_SECRET_KEY=your_flask_hex_seal_string
```

### 5. Launch the app
```
python app.py
```

---

## 🗺️ Future Vision

- AI Interview Question Generator: Automatically generate custom interview questions based on the candidate's skill gaps.

- Exportable Reports: Generate professional PDF feedback reports for candidates.

---

## 🤝 Contributing

Contributions are what make the open-source community an amazing place to learn, inspire, and create. Any contributions you make are greatly appreciated.

- Fork the Project

- Create your Feature Branch (git checkout -b feature/AmazingFeature)

- Commit your Changes (git commit -m 'Add some AmazingFeature')

- Push to the Branch (git push origin feature/AmazingFeature)

- Open a Pull Request

---

Developed with ❤️ by Yashraj kore
