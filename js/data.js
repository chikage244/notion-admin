// Domain metadata and question/flashcard loaders (with in-memory cache).

export const DOMAINS = [
  {
    id: "sharing",
    nameJa: "共有と権限",
    weight: 0.18,
    examCount: 9,
    file: "questions-sharing.json",
  },
  {
    id: "members",
    nameJa: "メンバーとゲスト",
    weight: 0.14,
    examCount: 7,
    file: "questions-members.json",
  },
  {
    id: "teamspaces",
    nameJa: "チームスペース",
    weight: 0.14,
    examCount: 7,
    file: "questions-teamspaces.json",
  },
  {
    id: "identity",
    nameJa: "認証とプロビジョニング",
    weight: 0.14,
    examCount: 7,
    file: "questions-identity.json",
  },
  {
    id: "security",
    nameJa: "セキュリティと監査",
    weight: 0.16,
    examCount: 8,
    file: "questions-security.json",
  },
  {
    id: "workspace",
    nameJa: "ワークスペース管理",
    weight: 0.12,
    examCount: 6,
    file: "questions-workspace.json",
  },
  {
    id: "integrations",
    nameJa: "連携とAPI",
    weight: 0.06,
    examCount: 3,
    file: "questions-integrations.json",
  },
  {
    id: "plans",
    nameJa: "プランと請求",
    weight: 0.06,
    examCount: 3,
    file: "questions-plans.json",
  },
];

const questionCache = new Map();
let allQuestionsCache = null;
let flashcardsCache = null;

/**
 * Load questions for a single domain (in-memory cached).
 * @param {string} domainId
 * @returns {Promise<Array>}
 */
export async function loadQuestions(domainId) {
  if (questionCache.has(domainId)) return questionCache.get(domainId);
  const domain = DOMAINS.find((d) => d.id === domainId);
  if (!domain) throw new Error(`Unknown domain: ${domainId}`);
  const res = await fetch(`./data/${domain.file}`);
  if (!res.ok) throw new Error(`Failed to load questions for ${domainId}: ${res.status}`);
  const questions = await res.json();
  questionCache.set(domainId, questions);
  return questions;
}

/**
 * Load all questions across all domains (in-memory cached).
 * @returns {Promise<Array>}
 */
export async function loadAllQuestions() {
  if (allQuestionsCache) return allQuestionsCache;
  const lists = await Promise.all(DOMAINS.map((d) => loadQuestions(d.id)));
  allQuestionsCache = lists.flat();
  return allQuestionsCache;
}

/**
 * Load all flashcards (in-memory cached).
 * @returns {Promise<Array>}
 */
export async function loadFlashcards() {
  if (flashcardsCache) return flashcardsCache;
  const res = await fetch("./data/flashcards.json");
  if (!res.ok) throw new Error(`Failed to load flashcards: ${res.status}`);
  flashcardsCache = await res.json();
  return flashcardsCache;
}
