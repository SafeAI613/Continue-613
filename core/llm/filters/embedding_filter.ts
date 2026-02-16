import OpenAI from "openai";
import processedData from "./processed_topics.json"; // טעינת הווקטורים המוכנים
import { ALLOWED_TOPICS, BLOCKED_TOPICS } from "./topics";

const STOP_WORDS = [
  "איך",
  "מה",
  "למה",
  "כמה",
  "מי",
  "מתי",
  "האם",
  "את",
  "על",
  "עם",
];

// יצירת רשימת מילים אסורות פעם אחת בלבד (פרוק המשפטים למילים)
function extractBlockedKeywords(topics: string[]): string[] {
  const words = topics.flatMap((topic) =>
    topic
      .toLowerCase()
      .replace(/[?,.()]/g, "")
      .split(/\s+/),
  );
  return [...new Set(words)].filter(
    (word) => word.length > 2 && !STOP_WORDS.includes(word),
  );
}

const ALL_BLOCKED_KEYWORDS = extractBlockedKeywords(BLOCKED_TOPICS);

const openai = new OpenAI({});

/**
 * פונקציה מהירה לבדיקה - לא שולחת את הקטגוריות ל-API
 */
export async function isAllowed(userInput: string) {
  const lowerInput = userInput.toLowerCase();

  // --- שלב ראשון: סינון אקטיבי של מילים אסורות (Heuristic Block) ---
  const foundBlockedWord = ALL_BLOCKED_KEYWORDS.find((word) =>
    lowerInput.includes(word),
  );

  if (foundBlockedWord) {
    return {
      allowed: false,
      maxAllowed: 0,
      maxBlocked: 0,
      diff: 0,
      reason: `Heuristic Block: Found forbidden topic (${foundBlockedWord})`,
    };
  }

  // --- שלב שני: בדיקה עם Embedding (רק אם המשפט "נקי" ממילים אסורות) ---
  // 1. קבלת וקטור רק לשאלת המשתמש (זול ומהיר)
  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: userInput,
  });
  const userVector = response.data[0]?.embedding || [];

  if (userVector.length === 0) {
    return { allowed: false, maxAllowed: 0, maxBlocked: 0, diff: 0 };
  }

  // 2. חישוב דמיון קוסינוס מול המערכים המוכנים
  const maxAllowed = Math.max(
    ...processedData.allowedVectors.map((v: number[]) =>
      cosineSimilarity(userVector, v),
    ),
  );
  const maxBlocked = Math.max(
    ...processedData.blockedVectors.map((v: number[]) =>
      cosineSimilarity(userVector, v),
    ),
  );

  // 3. חישוב ה-Diff
  const diff = maxAllowed - maxBlocked;

  // סף בסיסי נמוך יותר (כי ראינו ששאלות טובות מקבלות 0.27)
  const BASE_THRESHOLD = 0.25;

  // דרישת Diff מחמירה יותר לשאלות עם ציון נמוך
  const MIN_DIFF = 0.08;

  const IS_POTENTIAL_MIX = maxBlocked > 0.3;

  let allowed = false;
  let reason = "";

  if (maxAllowed < BASE_THRESHOLD) {
    allowed = false;
    reason = "Below threshold";
  } else if (diff < MIN_DIFF) {
    // אם ה-Diff נמוך, זה אומר שהשאלה דומה מדי לנושאים חסומים (כמו "איך מנקים תנור")
    allowed = false;
    reason = "Too ambiguous (low diff)";
  } else {
    allowed = true;
    reason = "Confirmed Technical";
  }

  // if (maxAllowed < 0.35) {
  //     allowed = false;
  //     reason = "Below threshold";
  // } else if (IS_POTENTIAL_MIX && diff < 0.25) {
  //     // אם יש חשד לערבוב, אנחנו דורשים Diff מאוד גבוה (0.25 במקום 0.05)
  //     allowed = false;
  //     reason = "Potential mix/ambiguous detected";
  // } else if (diff < 0.08) {
  //     allowed = false;
  //     reason = "Too ambiguous";
  // } else {
  //     allowed = true;
  //     reason = "Confirmed Technical";
  // }

  return {
    allowed,
    maxAllowed,
    maxBlocked,
    diff,
    reason: allowed
      ? "Confirmed Technical"
      : diff < MIN_DIFF
        ? "Too ambiguous or blocked category"
        : "Below threshold",
  };
}

function cosineSimilarity(a: number[], b: number[]): number {
  const dot = a.reduce((sum, ai, i) => sum + ai * (b[i] ?? 0), 0);
  const magA = Math.sqrt(a.reduce((sum, ai) => sum + ai * ai, 0));
  const magB = Math.sqrt(b.reduce((sum, bi) => sum + bi * bi, 0));
  return dot / (magA * magB);
}
