# GPA Calculator

A full-stack React application for calculating high school GPA from uploaded transcripts, with Firebase backend and AI-powered transcript parsing.

## Features

- **AI Transcript Parsing** — Upload PDF, JPG, or PNG transcripts; Claude extracts all course data automatically
- **Three GPA Types**
  - Unweighted (standard 4.0 scale)
  - Weighted (AP courses receive +1 point, max 5.0)
  - Academic (excludes PE and athletics)
- **Inline Grade Editing** — Change any grade and all GPA values update instantly and sync to Firebase
- **GPA Trend Chart** — Visualize GPA progression across semesters
- **Excel Export** — Download full course data + GPA summary as `.xlsx`
- **Google Sign-In** — Each user's data is isolated and stored securely in Firestore
- **GitHub Actions CI/CD** — Auto-deploys to Firebase Hosting on every push to `main`

---

## Project Structure

```
gpa-calculator/
├── public/
│   └── index.html
├── src/
│   ├── firebase/
│   │   ├── config.js              # Firebase init
│   │   └── transcriptService.js   # Firestore CRUD layer
│   ├── hooks/
│   │   ├── useAuth.js             # Auth state + Google sign-in
│   │   └── useCourses.js          # Course CRUD with optimistic UI
│   ├── utils/
│   │   ├── gpaUtils.js            # GPA calculation logic
│   │   ├── exportExcel.js         # XLSX export
│   │   └── transcriptParser.js    # Anthropic API integration
│   ├── components/
│   │   ├── LoginPage.jsx
│   │   ├── GPASummaryCards.jsx
│   │   ├── CourseTable.jsx
│   │   ├── GPATrendChart.jsx
│   │   ├── TranscriptUploader.jsx
│   │   └── AddCourseForm.jsx
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── .github/workflows/deploy.yml   # CI/CD
├── firestore.rules                # Security rules
├── firestore.indexes.json
├── firebase.json
├── .env.example
└── package.json
```

---

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/gpa-calculator.git
cd gpa-calculator
npm install
```

### 2. Create a Firebase project

1. Go to [Firebase Console](https://console.firebase.google.com/) and create a new project
2. Enable **Firestore Database** (start in production mode)
3. Enable **Authentication** → Sign-in method → **Google**
4. Register a **Web App** and copy the SDK config values
5. Install Firebase CLI and login:

```bash
npm install -g firebase-tools
firebase login
firebase use --add   # select your project
```

6. Deploy Firestore rules and indexes:

```bash
firebase deploy --only firestore
```

### 3. Get an Anthropic API key

Sign up at [console.anthropic.com](https://console.anthropic.com/) and create an API key.

### 4. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and fill in all values:

```
REACT_APP_ANTHROPIC_API_KEY=sk-ant-...
REACT_APP_FIREBASE_API_KEY=...
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=...
REACT_APP_FIREBASE_APP_ID=...
```

### 5. Run locally

```bash
npm start
```

App opens at `http://localhost:3000`.

---

## Deploy to Firebase Hosting

### Manual deploy

```bash
npm run build
firebase deploy --only hosting
```

### Automatic deploy via GitHub Actions

Add the following **GitHub Secrets** (Settings → Secrets and variables → Actions):

| Secret | Value |
|--------|-------|
| `FIREBASE_SERVICE_ACCOUNT` | Firebase service account JSON *(Project Settings → Service Accounts → Generate new private key)* |
| `REACT_APP_ANTHROPIC_API_KEY` | Your Anthropic API key |
| `REACT_APP_FIREBASE_API_KEY` | Firebase API key |
| `REACT_APP_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `REACT_APP_FIREBASE_PROJECT_ID` | Firebase project ID |
| `REACT_APP_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `REACT_APP_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `REACT_APP_FIREBASE_APP_ID` | Firebase app ID |

Every push to `main` will automatically build and deploy.

---

## GPA Calculation Rules

| Grade | Points |
|-------|--------|
| A / A+ | 4.0 |
| A- | 3.7 |
| B+ | 3.3 |
| B | 3.0 |
| B- | 2.7 |
| C+ | 2.3 |
| C | 2.0 |
| C- | 1.7 |
| D+ | 1.3 |
| D | 1.0 |
| D- | 0.7 |
| F / WF | 0.0 |

- **Weighted GPA**: AP courses get +1.0 added to their grade points (capped at 5.0)
- **Academic GPA**: Courses containing "PE", "Track", "Athletics", or similar keywords are excluded
- GPA = Σ(grade points × credits) ÷ Σ(credits)

---

## Firestore Data Structure

```
students/
  {userId}/                    ← user profile (name, email)
    courses/
      {courseId}/              ← one document per course
        course:    string
        grade:     string
        credits:   number
        year:      number (9–12)
        sem:       number (1 or 2)
        createdAt: timestamp
        updatedAt: timestamp
```

---

## Security

- Firestore rules ensure each authenticated user can only access their own data
- API keys are stored in `.env` (never committed to git)
- For production, consider moving the Anthropic API call to a Firebase Cloud Function to keep the key server-side

---

## License

MIT
