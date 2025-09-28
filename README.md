# Charit Sharma AI Interview 🤖

A smart web application designed to **automate the first round of technical screening** for full-stack developers.  
This project harnesses the **Google Gemini API** to create timed, adaptive interviews that give candidates a realistic challenge while generating a detailed, scorable summary for recruiters.  

**[➡️ Live Demo](https://your-live-demo-url.vercel.app/)** | **[🎥 Video Walkthrough](https://your-video-link.com/)**  

---

## ✨ Features  

- **👨‍💻 Dual-View Interface** – Candidate-friendly chat panel + recruiter dashboard with real-time sync.  
- **📄 Resume Parsing** – Upload a PDF resume and instantly extract **name, email, and contact number**.  
- **🤖 AI-Generated Questions** – 6 unique questions (2 Easy, 2 Medium, 2 Hard) generated dynamically in a single Gemini API call.  
- **⏱️ Timed Sessions** – Each question comes with a realistic timer:  
  - Easy → 20s  
  - Medium → 60s  
  - Hard → 120s  
- **🧠 Automatic Scoring & Summary** – Gemini reviews the transcript, assigns a score, and produces a concise performance summary.  
- **📈 Candidate Dashboard** – View, search, and sort all completed interviews from one place.  
- **💾 Persistent Data** – Interview progress and candidate data remain intact even after page refresh (local storage).  
- **👋 Session Restore** – A “Welcome Back” modal lets candidates pick up where they left off.  

---

## 🛠️ Tech Stack  

- **Framework**: [Next.js](https://nextjs.org/) (App Router)  
- **Language**: [TypeScript](https://www.typescriptlang.org/)  
- **AI**: [Google Gemini API](https://ai.google.dev/)  
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)  
- **UI Library**: [shadcn/ui](https://ui.shadcn.com/)  
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) with persistence  
- **File Handling**:  
  - Frontend: [react-dropzone](https://react-dropzone.js.org/)  
  - Backend: [pdfjs-dist](https://mozilla.github.io/pdf.js/)  
- **Deployment**: [Vercel](https://vercel.com/)  

---

## 🚀 Getting Started  

Follow these steps to run locally:  

### Prerequisites  
- Node.js **v18+**  
- npm or yarn  

### Setup  

1. **Clone repository**  
   ```bash
   git clone https://github.com/your-username/charit-sharma-ai-interview.git
   cd charit-sharma-ai-interview
