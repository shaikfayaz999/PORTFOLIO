# Shaik Fayaz | Personal Portfolio

**Computer Science & Engineering (CSE IDP) Student | JNTUH**

Integrated B.Tech + M.Tech (2022–2027) | Hyderabad, India

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-Visit_Website-00C853?style=for-the-badge&logo=vercel&logoColor=white)](https://shaik-fayaz-portfolio.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge&logo=github)](https://github.com/shaikfayaz999)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/shaik-fayaz-473961257/)
[![Resume](https://img.shields.io/badge/Resume-View_PDF-E53935?style=for-the-badge&logo=adobeacrobatreader)](assets/Shaik_Fayaz_Resume.pdf)

---

## 🌐 Live Demo

**Portfolio Website:** https://shaik-fayaz-portfolio.vercel.app/

The portfolio is publicly deployed on Vercel and accessible from desktop, tablet, and mobile devices without requiring authentication.

- **Hosting Platform:** Vercel
- **Deployment:** Production
- **Accessibility:** Public
- **Source Code:** [GitHub Repository](https://github.com/shaikfayaz999/PORTFOLIO)

---

## 👨‍💻 About Me

I am Shaik Fayaz, a Computer Science and Engineering student pursuing a five-year Integrated B.Tech and M.Tech (IDP) program at Jawaharlal Nehru Technological University Hyderabad (JNTUH).

I am passionate about software engineering, problem-solving, application development, and exploring emerging technologies. My academic projects involve Android development, web development, databases, computer vision, edge computing, and natural language processing.

This portfolio showcases my technical capabilities, academic journey, project implementations, achievements, certifications, and professional experience.

### Academic Highlights

- **University:** JNTUH
- **Degree:** Integrated B.Tech + M.Tech in CSE (IDP)
- **Academic Duration:** 2022–2027
- **CGPA:** 8.50/10
- **Problem Solving:** 300+ DSA problems solved on InterviewBit
- **Featured Projects:** 4 academic projects, including an active dissertation

---

## 🚀 Portfolio Overview

This is a modern, responsive, multi-page personal portfolio website designed to present my academic and technical journey in a professional, interactive, and easily understandable format.

Each project has a dedicated page containing its problem statement, objectives, solution, implementation workflow, technologies, features, results, screenshots, and relevant resources.

### Website Features

- Modern dark-themed user interface
- Responsive desktop, tablet, and mobile layouts
- Smooth animations and interactive elements
- Dedicated project directory
- Numbered and individually documented projects
- Project filtering based on completion status
- Detailed project case studies
- Interactive screenshot viewer
- Categorized technical skills
- Education and experience sections
- Downloadable resume
- Direct contact and professional profile links
- Lightweight architecture without external framework dependencies

---

## 📂 Featured Projects

| No. | Project | Domain | Status |
|---|---|---|---|
| 01 | Privacy-Preserving Edge-Based Face Recognition | Edge Computing, Computer Vision, Android | In Progress |
| 02 | ClaimLens – Explainable AI-Powered Claim Verification | NLP, Applied AI | Completed |
| 03 | Biometric-Based Attendance Management System | Android, Computer Vision | Completed |
| 04 | University Management System | Web Development | Completed |

[Explore All Projects](https://shaik-fayaz-portfolio.vercel.app/work.html)

---

## Project 01: Privacy-Preserving Edge-Based Face Recognition

**Project Type:** Academic Dissertation  
**Status:** In Progress

### Overview

A privacy-preserving face recognition system designed to perform biometric processing directly on Android devices, reducing the need to transmit sensitive biometric information to remote servers.

### Problem Statement

Conventional cloud-based facial recognition systems may introduce privacy concerns, network dependency, and communication latency when processing sensitive biometric data.

### Proposed Solution

Perform facial recognition directly on the edge device, encrypt biometric embeddings before storage, and synchronize encrypted records when network connectivity becomes available.

### Key Features

- On-device facial detection and recognition
- FaceNet-based 128-dimensional facial embeddings
- Euclidean distance-based face matching
- AES encryption of biometric templates
- Android KeyStore-based key protection
- Offline-first architecture
- Local database storage
- Deferred Firebase synchronization

### Implementation Workflow

```text
Camera Capture
      ↓
Face Detection
      ↓
FaceNet Embedding Generation
      ↓
Local Face Matching
      ↓
AES Encryption
      ↓
Local Database Storage
      ↓
Secure Synchronization When Online
```

### Technologies Used

- Kotlin
- Jetpack Compose
- CameraX
- ML Kit
- TensorFlow Lite
- FaceNet
- Android KeyStore
- AES Encryption
- Room / SQLite
- Firebase Firestore

### Current Status

The core implementation includes local inference, encrypted template storage, and synchronization capabilities.

Formal evaluation of recognition accuracy, false acceptance rate, false rejection rate, inference latency, memory consumption, and energy efficiency is currently in progress.

### Project Resources

- [Detailed Case Study](https://shaik-fayaz-portfolio.vercel.app/projects/edge-face-recognition.html)
- [GitHub Repository](https://github.com/shaikfayaz999/Privacy-Preserving-Edge-Based-Face-Recognition)
- [Download APK](https://drive.google.com/file/d/11jCt8L35pcyfZ2fuZ9GKGd_khihNaGSo/view?usp=drive_link)

---

## Project 02: ClaimLens – Explainable AI-Powered Claim Verification System

**Project Type:** B.Tech Team Mini-Project  
**Status:** Completed

### Overview

ClaimLens is an explainable claim-verification system designed to analyze textual claims, retrieve relevant evidence from multiple sources, and provide evidence-based verdicts.

### Problem Statement

Online information may contain complex or misleading claims that cannot be reliably evaluated using a simple true-or-false classification.

### Solution

ClaimLens decomposes complex claims into smaller verifiable assumptions, retrieves relevant evidence, assesses source reliability, and generates explainable verification results.

### Key Features

- Claim extraction and decomposition
- Multi-source evidence retrieval
- Semantic similarity-based passage ranking
- Natural Language Inference (NLI)
- Source reliability assessment
- Duplicate evidence detection
- Conflict-aware verdict generation
- Interactive investigation dashboard
- Explainable results with supporting citations

### Implementation Workflow

```text
User Input / Article
        ↓
Claim Extraction
        ↓
Assumption Decomposition
        ↓
Evidence Retrieval
        ↓
Semantic Ranking
        ↓
NLI Classification
        ↓
Source Reliability Assessment
        ↓
Explainable Verification Result
```

### Technologies Used

- Python
- PyTorch
- Sentence-BERT
- DeBERTa
- Hugging Face
- Natural Language Processing
- Tavily API
- Streamlit

### Results

- 266 offline tests passed
- 6 supported claims in a documented demonstration
- 28 evidence documents retrieved during the demonstration
- 18 generated search queries

These figures represent documented test and demonstration results, not an overall accuracy benchmark. Further evaluation using the FEVER dataset and real-world claims is planned.

### Project Resources

- [Detailed Case Study](https://shaik-fayaz-portfolio.vercel.app/projects/claimlens.html)
- [GitHub Repository](https://github.com/shaikfayaz999/CLAIM-LENS-PROJECT)

---

## Project 03: Biometric-Based Attendance Management System

**Project Type:** B.Tech Academic Project  
**Status:** Completed

### Overview

An Android-based application developed to automate student attendance through facial recognition while supporting offline operation and cloud synchronization.

### Problem Statement

Traditional attendance methods require manual effort and may be affected by recording errors and unreliable internet connectivity.

### Solution

The application identifies registered students through on-device facial recognition, records attendance locally, and synchronizes data with Firebase when connectivity is restored.

### Key Features

- Student facial profile registration
- On-device facial recognition
- Session-based attendance management
- Verified student attendance records
- Subject-wise attendance analysis
- Offline local storage
- Firebase synchronization

### Technologies Used

- Java
- Python
- Android Studio
- TensorFlow Lite
- OpenCV
- MediaPipe
- SQLite
- Firebase

### Project Note

This project shares its working Android build and repository with the related dissertation. However, its primary focus is academic attendance management, while the dissertation focuses on privacy-preserving edge recognition.

### Project Resources

- [Detailed Case Study](https://shaik-fayaz-portfolio.vercel.app/projects/biometric-attendance.html)
- [GitHub Repository](https://github.com/shaikfayaz999/Privacy-Preserving-Edge-Based-Face-Recognition)
- [Download APK](https://drive.google.com/file/d/11jCt8L35pcyfZ2fuZ9GKGd_khihNaGSo/view?usp=drive_link)

---

## Project 04: University Management System

**Project Type:** B.Tech Academic Project  
**Status:** Completed

### Overview

A role-based web application developed to simplify academic and administrative workflows within a university.

### Problem Statement

Managing attendance, timetables, student records, and academic information through disconnected systems can reduce efficiency and increase administrative effort.

### Solution

A centralized web application with separate portals for HODs, faculty members, and students, supported by Firebase-backed real-time data management.

### Key Features

- Role-based user portals
- HOD portal
- Faculty portal
- Student portal
- Attendance management
- Timetable scheduling
- Student record management
- Real-time database synchronization

### Technologies Used

- HTML
- CSS
- JavaScript
- Firebase

### Project Resources

- [Detailed Case Study](https://shaik-fayaz-portfolio.vercel.app/projects/university-management.html)
- [GitHub Repository](https://github.com/shaikfayaz999/University-Management-System-Web)
- [Live Project Demo](https://utms.infinityfreeapp.com/)

---

## 🛠️ Portfolio Technology Stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

| Technology | Purpose |
|---|---|
| HTML5 | Semantic website structure |
| CSS3 | Responsive design, styling, and animations |
| JavaScript | Navigation, filtering, and interactive features |
| WebP | Optimized project screenshots and images |
| Local Fonts | Inter, Space Grotesk, and DM Mono typography |
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Public production deployment |

The portfolio is built using native web technologies without requiring external JavaScript frameworks, package installations, or backend services.

---

## 💡 Technical Skills

### Programming Languages

- Java
- Python
- C
- SQL
- Kotlin
- JavaScript

### Software and Web Development

- HTML5
- CSS3
- Android Development
- Jetpack Compose
- REST APIs
- Streamlit

### Computer Science Fundamentals

- Data Structures and Algorithms
- Object-Oriented Programming
- Database Management Systems

### Databases

- MySQL
- SQLite
- Room Database
- Firebase

### Applied AI and Computer Vision

- Machine Learning
- Deep Learning
- Natural Language Processing
- Computer Vision
- TensorFlow Lite
- PyTorch
- OpenCV
- MediaPipe
- Hugging Face
- Sentence-BERT
- DeBERTa

### Development Tools

- Git
- GitHub
- Android Studio
- Visual Studio Code
- Figma

---

## 📁 Repository Structure

```text
PORTFOLIO/
│
├── index.html
├── work.html
├── README.md
├── .nojekyll
│
├── projects/
│   ├── edge-face-recognition.html
│   ├── claimlens.html
│   ├── biometric-attendance.html
│   └── university-management.html
│
├── css/
│   └── style.css
│
├── js/
│   └── main.js
│
└── assets/
    ├── Shaik_Fayaz_Resume.pdf
    ├── favicon.png
    ├── img/
    └── fonts/
```

---

## ⚙️ Getting Started

### Step 1: Clone the Repository

```bash
git clone https://github.com/shaikfayaz999/PORTFOLIO.git
```

### Step 2: Navigate to the Project Directory

```bash
cd PORTFOLIO
```

### Step 3: Run the Portfolio

Open the `index.html` file directly in any modern web browser.

No additional dependencies or installations are required.

### Alternative: Run Using a Local Server

If Python is installed, execute the following command inside the project directory:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

---

## ☁️ Deployment on Vercel

The portfolio is successfully deployed as a static website on Vercel.

### Production URL

https://shaik-fayaz-portfolio.vercel.app/

### Deployment Configuration

| Configuration | Details |
|---|---|
| Hosting Provider | Vercel |
| Application Type | Static Website |
| Framework | None |
| Build Command | Not Required |
| Install Command | Not Required |
| Output Directory | Repository Root |
| HTTPS | Enabled |
| Public Access | Enabled |

### Deployment Workflow

```text
Portfolio Source Code
        ↓
GitHub Repository
        ↓
Vercel Deployment
        ↓
Public Portfolio Website
```

The current production version was deployed directly using the verified source files from GitHub. Future source-code changes require redeployment unless automatic GitHub integration is configured.

---

## 🔧 Customization and Maintenance

| File | Purpose |
|---|---|
| `index.html` | Personal profile, education, skills, and experience |
| `work.html` | Project directory |
| `projects/` | Individual project case studies |
| `css/style.css` | Layout, appearance, and animations |
| `js/main.js` | Interactive website functionality |
| `assets/img/` | Images and application screenshots |
| `assets/Shaik_Fayaz_Resume.pdf` | Latest resume |

---

## 🎯 Future Improvements

- Add upcoming academic and personal projects
- Update dissertation research and experimental results
- Expand project demonstrations and technical documentation
- Improve accessibility and website performance
- Add new certifications and professional achievements
- Configure automated deployment through GitHub integration

---

## 📄 License and Credits

This repository contains my personal portfolio and documentation of my academic projects.

The locally hosted fonts include their respective open-source license notices inside the `assets/fonts/` directory.

---

## 📬 Contact Me

**Shaik Fayaz**

Integrated B.Tech + M.Tech  
Computer Science & Engineering (CSE IDP)  
Jawaharlal Nehru Technological University Hyderabad

- **Portfolio:** [Visit Live Website](https://shaik-fayaz-portfolio.vercel.app/)
- **Email:** [shaikfayaz73822@gmail.com](mailto:shaikfayaz73822@gmail.com)
- **GitHub:** [shaikfayaz999](https://github.com/shaikfayaz999)
- **LinkedIn:** [Shaik Fayaz](https://www.linkedin.com/in/shaik-fayaz-473961257/)
- **InterviewBit:** [View Profile](https://www.interviewbit.com/profile/don-999_483/)
- **Resume:** [Download Resume](assets/Shaik_Fayaz_Resume.pdf)

---

<div align="center">

### ⭐ Thank You for Visiting My Portfolio!

Designed and developed to showcase my academic journey, technical skills, practical projects, and continuous learning as a Computer Science and Engineering student.

**Developed by Shaik Fayaz**

[🌐 Visit Live Portfolio](https://shaik-fayaz-portfolio.vercel.app/)

</div>
