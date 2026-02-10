
# Toiral School Management System 🎓

**Toiral School Management** is a premium, full-featured educational platform designed specifically for the Bangladeshi academic landscape. It combines modern minimalist design with high-utility features for Students, Teachers, and Administrators.

---

## 🎨 Design Philosophy & UX
The application follows a **Dual-Tone Design Language**:
- **Administrative (Admin/Teacher):** Professional, structured, and calm. Uses a neutral palette of deep slates, warm grays, and charcoal text to emphasize efficiency and trustworthiness.
- **Student-Facing:** Playful, bold, and encouraging. Features rounded corners, brighter teal accents, micro-interactions, and an "app-like" mobile interface to drive engagement and motivation.

---

## 👥 Role-Based Feature Suite

### 1. Student Dashboard (The Learner's Hub)
*   **Academic At-a-Glance:** Real-time stats for Attendance %, Current GPA, and Class Rank.
*   **AI Tutor (Gemini Powered):** A conversational learning assistant that explains complex topics in simple English/Bengali, helps with homework, and provides study plans.
*   **Learning Hub:** Access to subject-wise chapters, video lessons, and downloadable PDF resources (Formulas, Board Questions).
*   **Result Portal:** Detailed term-wise marksheet with class comparisons, performance trends (Recharts), and teacher feedback.
*   **Financial Tracker:** Personal billing history, upcoming fee notifications, and online payment integration (bKash/Nagad concepts).
*   **Mobile-First Navigation:** Persistent bottom navigation bar for a native app experience on smartphones.

### 2. Teacher Dashboard (The Academic Auditor)
*   **Student Performance Tracking:** Student-centric profile views showing historical academic data and guardian contacts.
*   **Attendance Registry:** A streamlined workflow to mark daily presence by class and date with bulk "Mark All Present" capabilities.
*   **Smart Gradebook:** Subject-wise mark entry system with draft saving and batch-publishing controls.
*   **Guardian Communication:** Direct access to guardian phone numbers and communication logs for performance reporting.
*   **Academic Feed:** Stay updated with school-wide notices and urgent faculty announcements.

### 3. Admin Dashboard (The System Oversight)
*   **Financial Oversight:** High-level collection summaries, target tracking vs. actual revenue, and pending fee reports.
*   **Class & Batch Management:** Tooling to create new classes, define shifts (Morning/Day), and assign Lead Teachers.
*   **System Activity Logs:** A real-time audit trail of all administrative and academic actions taken across the platform.
*   **Student/Teacher Directory:** Master list management with the ability to audit any profile or academic record.
*   **Branding & Settings:** Control school identity, system themes, and automated notification triggers.

---

## 🔄 Core Workflows & Logic

### A. The Attendance Workflow
1.  **Select Batch:** Choose from a grid of assigned classes (e.g., Class 9 Science).
2.  **Date Picker:** Default to today, or select a past date for record adjustment.
3.  **Registry Entry:** Toggle "Present/Absent" for individual students or use bulk actions.
4.  **Finalize:** Sync data to the central database, triggering guardian alerts for absences.

### B. The Gradebook Cycle
1.  **Selection:** Admin/Teacher selects Class -> Assessment Cycle (e.g., Mid Term).
2.  **Entry:** Input marks for various subjects. The system auto-calculates letter grades (A+, A, etc.).
3.  **Drafting:** Save entries as drafts. Results are hidden from students at this stage.
4.  **Publication:** Use the "Release Results" control to push all data to student dashboards simultaneously.

### C. AI Tutor Interaction
1.  **Contextual Awareness:** The AI (Gemini 3 Flash) receives the student's name, class, and current subject context.
2.  **Multilingual Support:** Seamlessly switch between English and Bengali for explanations.
3.  **Safe Learning:** Designed to explain "How" rather than just giving direct answers.

---

## 📱 Mobile Experience (App-Like Feel)
- **Bottom Navigation:** Students see `Home | Learning | Tutor | Results | Notices` at the bottom of their screen.
- **Touch-Friendly:** Large 2.5rem - 3rem rounded cards and buttons designed for thumb-interaction.
- **Fast Profile Access:** Tap the profile avatar in the header to instantly see IDs and personal details.

---

## 🛠 Technical Specifications
- **Frontend:** React 19 (ES6+), Tailwind CSS (Custom Theme).
- **Icons:** Lucide React (Consistently weighted at 1.5 - 2px).
- **Charts:** Recharts (Area charts for performance tracking).
- **AI Engine:** Google Gemini API (@google/genai).
- **Fonts:** Inter (English) & Hind Siliguri (Bengali) for optimized readability.
- **Navigation:** React Router (HashRouter) for stable client-side routing.

---

## 🇧🇩 Localized Features
- **Bengali Language Support:** Complete UI translation for all three roles.
- **Bangladeshi Grading Scale:** Default 80+=A+, 33=Pass logic implemented.
- **Identity Management:** Digital ID card and Roll number tracking.
- **Guardian Focus:** Emergency contact and "Call Guardian" quick-actions.
