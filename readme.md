# ⚡ Kinetic AI — Cognitive Behavior Engine

> **Clarity. Action. Momentum.**  
> Stop overthinking. Start moving.

---

## 🚀 Quick Start

### 1. Install backend dependencies
```bash
npm install
```

### 2. Start the backend server
```bash
npm start
# → Backend running at http://localhost:5000
```

### 3. Open the frontend
Open `index.html` directly in your browser — or serve it:
```bash
npx serve .
```

---

## 📁 File Structure

```
kinetic-ai/
├── server.js       ← Express backend (cognitive analysis engine)
├── package.json    ← Node dependencies
├── index.html      ← Full frontend (self-contained, zero build step)
└── README.md
```

---

## 🔌 API Reference

### `POST /api/clarity`

**Request:**
```json
{ "text": "I can't decide whether to quit my job..." }
```

**Response:**
```json
{
  "clarity": "TRUTH: ...\nWHY: ...\nACTION: ...",
  "productivity": {
    "reality": "...",
    "perception": "...",
    "gap": "...",
    "fix": "..."
  },
  "focusScore": 62,
  "isOverthinking": true,
  "repeat": false,
  "streak": 3,
  "raw": {
    "productiveMinutes": 12,
    "wastedMinutes": 8
  }
}
```

---

## ✨ Feature Highlights

| Feature | Description |
|---|---|
| 🧠 Clarity Engine | Parses thought into TRUTH / WHY / ACTION |
| 📊 Analytics Dashboard | Focus score, productive vs wasted minutes |
| 🔍 Reality vs Perception | Exposes the gap between what is and what feels |
| 📈 Productivity Chart | Chart.js bar chart per session |
| 🔁 Repeat Detection | Flags when you're re-analyzing the same thought |
| 📜 Session History | Last 20 sessions, clickable to reload |
| 🔥 Streak Counter | Motivational session tracking |
| ⌨️ Keyboard Shortcut | `Ctrl+Enter` to submit |

---

## 🏆 Hackathon Notes

- **Zero dependencies on the frontend** (except Chart.js CDN)
- **No build step required** — open `index.html` and go
- **Premium SaaS aesthetic** — Syne + DM Sans, glassmorphism, grain texture
- **Domain-aware AI** — detects career / relationship / finance / health / creative contexts
- **Behavioral science baked in** — overthinking detection uses linguistic signal analysis