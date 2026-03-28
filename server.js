// ============================================================
//  Kinetic AI — Backend Server
//  POST /api/clarity  →  cognitive behavior analysis engine
// ============================================================

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ── Utility helpers ─────────────────────────────────────────

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function computeFocusScore(text) {
  const words = countWords(text);
  const questionMarks = (text.match(/\?/g) || []).length;
  const hedgeWords = (
    text.match(/\b(maybe|perhaps|possibly|might|could|should i|what if|but|however|although|worried|scared|anxious|confused)\b/gi) || []
  ).length;
  const fillerWords = (
    text.match(/\b(um|uh|like|just|really|very|so|basically|literally|actually)\b/gi) || []
  ).length;

  let score = 100;
  score -= Math.min(40, questionMarks * 8);
  score -= Math.min(30, hedgeWords * 5);
  score -= Math.min(15, fillerWords * 2);
  score -= Math.min(15, Math.max(0, (words - 80) * 0.3));

  return Math.max(5, Math.round(score));
}

function detectOverthinking(text) {
  const signals = [
    /\?.*\?/,                          // multiple questions
    /\b(what if|overthink|spiral|loop|circular|going in circles)\b/i,
    /\b(both|either|neither|pros and cons|on one hand|on the other)\b/i,
    /\b(should i|do i|can i|will i|am i|is it|are they)\b.*\?/i,
    /\b(stressed|anxious|worried|scared|fear|panic|dread)\b/i,
  ];
  return signals.filter((r) => r.test(text)).length >= 2;
}

function buildClarity(text, focusScore, isOverthinking) {
  const lower = text.toLowerCase();

  // ── Domain detection ──────────────────────────────────────
  const domains = {
    career:    /\b(job|career|promotion|work|boss|resign|quit|salary|interview|colleague|office|startup|company)\b/i,
    relationship: /\b(relationship|partner|friend|girlfriend|boyfriend|wife|husband|family|love|trust|breakup|date|marriage)\b/i,
    health:    /\b(health|diet|exercise|workout|sleep|tired|sick|doctor|fitness|weight|mental)\b/i,
    finance:   /\b(money|invest|debt|savings|budget|loan|rent|mortgage|stock|crypto|spend|afford)\b/i,
    creative:  /\b(project|idea|create|build|design|write|launch|product|startup|app|business)\b/i,
    decision:  /\b(decide|choice|choose|option|pick|select|which|go with|commit)\b/i,
  };

  let domain = "general";
  for (const [key, rx] of Object.entries(domains)) {
    if (rx.test(text)) { domain = key; break; }
  }

  // ── Truth statements per domain ───────────────────────────
  const truths = {
    career:       "Your career indecision is costing you compounding opportunity. The longer you delay, the more leverage you lose.",
    relationship: "Clarity in relationships comes from honesty, not analysis. You already know what feels right.",
    health:       "Your body is giving you clear signals. The habit you resist is exactly the one you need.",
    finance:      "Financial anxiety shrinks the moment you face the actual numbers. Start with one concrete action.",
    creative:     "Your idea is good enough to start. Perfection is procrastination in disguise.",
    decision:     "You already know the answer. Your mind is stalling to avoid accountability.",
    general:      "The pattern holding you back is avoidance disguised as analysis. Action creates clarity.",
  };

  // ── Why statements ────────────────────────────────────────
  const whys = {
    career:       "You're optimizing for certainty in an inherently uncertain field. Career growth requires calculated risk.",
    relationship: "You're seeking external validation for an internal knowing. Trust your instincts first.",
    health:       "You're treating symptoms with research instead of behavior. Information without action is inert.",
    finance:      "Avoidance of financial reality compounds the problem exponentially over time.",
    creative:     "You've mistaken preparation for progress. The market will always tell you more than planning will.",
    decision:     "Decision fatigue is real — but prolonged indecision drains more energy than a committed choice ever will.",
    general:      "Your brain is burning energy maintaining multiple unresolved loops simultaneously. That's cognitive debt.",
  };

  // ── Actions ───────────────────────────────────────────────
  const actions = {
    career:       "Write down your non-negotiables in 3 bullet points. Email one person today about the opportunity.",
    relationship: "Say what you actually mean to the person involved — today, in one honest conversation.",
    health:       "Do the minimum viable version of the habit right now. 5 minutes. Start the clock.",
    finance:      "Open your bank app, export last month's transactions, and categorize every line. Now.",
    creative:     "Ship a rough version in 72 hours. Set a public deadline right now — tweet it, tell a friend.",
    decision:     "Set a timer for 10 minutes. When it ends, commit to one path. No extensions.",
    general:      "Pick the single most important task. Start a 25-minute timer. Do only that thing.",
  };

  const truth   = truths[domain]  || truths.general;
  const why     = whys[domain]    || whys.general;
  const action  = actions[domain] || actions.general;

  const clarityText = `TRUTH: ${truth}\nWHY: ${why}\nACTION: ${action}`;
  return clarityText;
}

function buildProductivity(text, focusScore, isOverthinking) {
  const wordCount   = countWords(text);
  const sessionMins = Math.min(60, Math.max(5, Math.round(wordCount * 0.4)));

  const productive  = Math.round(sessionMins * (focusScore / 100));
  const wasted      = sessionMins - productive;

  const perceptions = [
    "You feel like you've been productive because you've been mentally busy.",
    "You think deep analysis equals progress.",
    "You perceive sustained effort — but effort isn't the same as output.",
    "You feel like you're almost ready to decide.",
  ];

  const realities = [
    "You've been running mental simulations that produce zero tangible output.",
    "You've been thinking about the work, not doing the work.",
    "Your actual progress is a fraction of your perceived progress.",
    "You've consumed more time than you've created value.",
  ];

  const gaps = [
    "The gap between perceived and actual progress is widening with each hour of inaction.",
    "Cognitive effort without output is invisible — no one sees it, including future you.",
    "Your brain tricks you into feeling productive to avoid the discomfort of real action.",
    "Time perception during worry loops is severely distorted.",
  ];

  const fixes = [
    "Measure output, not effort. Set one deliverable for the next hour.",
    "Replace one analysis session with one execution session today.",
    "Use time-boxing: fixed slots for thinking, fixed slots for doing.",
    "Define 'done' before you start. Vague goals produce circular thinking.",
  ];

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  return {
    reality:    pick(realities),
    perception: pick(perceptions),
    gap:        pick(gaps),
    fix:        pick(fixes),
    productiveMinutes: productive,
    wastedMinutes:     wasted,
  };
}

// Track repeat submissions per session (in-memory, keyed by normalized text hash)
const submissionLog = new Map();
let globalStreak = 0;

// ── Main route ───────────────────────────────────────────────

app.post("/api/clarity", (req, res) => {
  const { text } = req.body;

  if (!text || text.trim().length < 5) {
    return res.status(400).json({ error: "Please enter at least a sentence." });
  }

  const focusScore    = computeFocusScore(text);
  const isOverthinking = detectOverthinking(text);

  // Repeat detection (simplified fingerprint)
  const key = text.trim().toLowerCase().slice(0, 60);
  const prevCount = submissionLog.get(key) || 0;
  const repeat = prevCount > 0;
  submissionLog.set(key, prevCount + 1);
  globalStreak++;

  const clarity    = buildClarity(text, focusScore, isOverthinking);
  const prodData   = buildProductivity(text, focusScore, isOverthinking);

  const response = {
    clarity,
    productivity: {
      reality:    prodData.reality,
      perception: prodData.perception,
      gap:        prodData.gap,
      fix:        prodData.fix,
    },
    focusScore,
    isOverthinking,
    repeat,
    streak: globalStreak,
    raw: {
      productiveMinutes: prodData.productiveMinutes,
      wastedMinutes:     prodData.wastedMinutes,
    },
  };

  // Simulate slight processing delay for UX realism
  setTimeout(() => res.json(response), 600 + Math.random() * 400);
});

app.get("/health", (_req, res) => res.json({ status: "Kinetic AI backend running ✅" }));

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`\n⚡ Kinetic AI Backend → http://localhost:${PORT}`);
  console.log(`   POST /api/clarity  — cognitive behavior engine ready\n`);
});