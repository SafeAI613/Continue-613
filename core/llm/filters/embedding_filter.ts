import OpenAI from "openai";
import processedData from "./processed_topics.json"; // טעינת הווקטורים המוכנים

/**
 * פונקציה מהירה לבדיקה - לא שולחת את הקטגוריות ל-API
 */
export async function isAllowed(userInput: string) {
  // --- שלב שני: בדיקה עם Embedding (רק אם המשפט "נקי" ממילים אסורות) ---
  // 1. קבלת וקטור רק לשאלת המשתמש (זול ומהיר)
  const res = await fetch(
    "https://ai613.autodidact.co.il/console/api/api/embed",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: userInput }),
    },
  );

  const data = await res.json();
  const userVector = data.embedding || [];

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

  console.log("diff < MIN_DIFF", diff < MIN_DIFF);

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
