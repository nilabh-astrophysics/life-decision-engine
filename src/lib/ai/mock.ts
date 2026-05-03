import type { AnalyzeOptions, DecisionAnalysis } from "@/lib/types";

type DecisionCategory =
  | "career"
  | "finance"
  | "relationship"
  | "startup"
  | "education"
  | "general";

type CategoryProfile = {
  baseRisk: number;
  keywords: string[];
  upside: string[];
  downside: string[];
  year1: string[];
  year3: string[];
  year5: string[];
};

const profiles: Record<DecisionCategory, CategoryProfile> = {
  career: {
    baseRisk: 42,
    keywords: ["job", "career", "salary", "promotion", "manager", "company", "quit", "work"],
    upside: [
      "It can improve your daily energy if the new path better matches your strengths.",
      "Career moves create information that staying still rarely provides.",
      "A deliberate transition can increase earning power and network quality."
    ],
    downside: [
      "Changing work paths can expose skill gaps you will need to close quickly.",
      "The opportunity cost is real if the move weakens stability without a clear upside.",
      "A bad manager, weak market, or rushed exit plan can make the switch expensive."
    ],
    year1: [
      "The first year is mostly adjustment, credibility building, and discovering whether the new work actually fits.",
      "You will likely trade comfort for learning speed while your routines and finances recalibrate."
    ],
    year3: [
      "By year three, the decision should show up as stronger skills, better leverage, or a clear signal to pivot.",
      "The path either compounds into a better role or reveals that the original frustration was not solved by changing jobs."
    ],
    year5: [
      "Five years out, the payoff depends on whether you keep upgrading your skills instead of merely changing scenery.",
      "The decision can become a strong career inflection point if you treat it as a strategy, not an escape hatch."
    ]
  },
  finance: {
    baseRisk: 55,
    keywords: ["money", "loan", "debt", "invest", "investment", "buy", "house", "rent", "savings"],
    upside: [
      "The upside is measurable, which makes the decision easier to review objectively.",
      "If the numbers work under conservative assumptions, the move can strengthen future options.",
      "A disciplined financial plan can turn uncertainty into a controlled bet."
    ],
    downside: [
      "Optimistic assumptions can hide the real downside until cash flow gets tight.",
      "Debt and long lock-in periods reduce your ability to recover from surprises.",
      "The risk is not only losing money; it is losing flexibility when you need it most."
    ],
    year1: [
      "Year one will test whether the monthly numbers feel manageable outside the spreadsheet.",
      "The early result depends on cash flow discipline and whether unexpected costs stay contained."
    ],
    year3: [
      "By year three, compounding can help you, but only if the original assumptions were conservative.",
      "The decision should either produce financial breathing room or reveal that the risk was underpriced."
    ],
    year5: [
      "Five years out, the outcome is driven by liquidity, patience, and whether you avoided panic decisions.",
      "This can be a wealth-building move if downside protection is built before upside chasing."
    ]
  },
  relationship: {
    baseRisk: 48,
    keywords: ["relationship", "partner", "marry", "marriage", "breakup", "divorce", "friend", "family"],
    upside: [
      "Clear action can reduce emotional limbo and force honest conversations.",
      "The decision may protect your long-term wellbeing if the current pattern is draining you.",
      "Naming the real issue can create intimacy or reveal incompatibility faster."
    ],
    downside: [
      "Emotional decisions can feel certain in the moment and look incomplete later.",
      "Avoiding a hard conversation can make the final decision harsher than it needs to be.",
      "If trust or respect is already damaged, small compromises may not repair the core problem."
    ],
    year1: [
      "The first year will reveal whether communication improves or the same conflict repeats under a new label.",
      "You may feel relief quickly, but the deeper test is whether your behavior patterns actually change."
    ],
    year3: [
      "By year three, the relationship should feel either more secure or clearly misaligned.",
      "The decision will have shaped your standards, boundaries, and tolerance for unresolved tension."
    ],
    year5: [
      "Five years out, the cost of ignoring the truth is usually higher than the cost of facing it early.",
      "The best outcome is not simply staying or leaving; it is choosing a life that does not require self-betrayal."
    ]
  },
  startup: {
    baseRisk: 63,
    keywords: ["startup", "business", "founder", "launch", "client", "product", "company", "side hustle"],
    upside: [
      "A small launch can generate real market feedback faster than more planning.",
      "The upside is asymmetric if you cap downside and learn from actual customers.",
      "Building something yourself can sharpen judgment, resilience, and earning capacity."
    ],
    downside: [
      "Most startup risk is not the idea; it is distribution, focus, and running out of time or cash.",
      "Enthusiasm can disguise weak customer demand until money is already gone.",
      "If you quit too early, the business has to support both the experiment and your life."
    ],
    year1: [
      "Year one should be treated as validation: customer conversations, small revenue, and brutal focus.",
      "The first year will punish vague strategy and reward fast learning from paying users."
    ],
    year3: [
      "By year three, you should know whether this is a durable business or an expensive identity project.",
      "The venture either has repeatable demand or needs a serious reset before it consumes more runway."
    ],
    year5: [
      "Five years out, compounding only happens if you solved distribution and kept your personal finances alive.",
      "The best case is meaningful autonomy; the worst case is burnout with little transferable leverage."
    ]
  },
  education: {
    baseRisk: 34,
    keywords: ["degree", "college", "university", "course", "study", "school", "education", "masters"],
    upside: [
      "Learning can raise your ceiling if it connects directly to a clear next step.",
      "Credentials help most when they unlock access you cannot get another way.",
      "A focused program can compress years of scattered learning into a stronger path."
    ],
    downside: [
      "Education is expensive if it becomes a delay tactic instead of a lever.",
      "A credential without market demand may add confidence but not opportunity.",
      "The time cost matters as much as tuition if your current momentum is strong."
    ],
    year1: [
      "Year one will show whether the program improves discipline, options, and clarity.",
      "The immediate value depends on how quickly you turn learning into visible projects or credentials."
    ],
    year3: [
      "By year three, the decision should translate into better roles, stronger skills, or a clearer specialty.",
      "If the credential is not creating access, you will need to extract value through projects and networking."
    ],
    year5: [
      "Five years out, education pays off when it becomes applied expertise, not just a line on a profile.",
      "The long-term return depends on the quality of the field and your follow-through after graduation."
    ]
  },
  general: {
    baseRisk: 38,
    keywords: [],
    upside: [
      "The decision can create useful momentum if you define what a good outcome looks like.",
      "A reversible first step lets you learn without overcommitting.",
      "Clarifying tradeoffs can reduce anxiety and make the next move smaller."
    ],
    downside: [
      "The biggest risk is making a permanent choice from temporary emotion.",
      "Vague goals can make almost any outcome feel disappointing.",
      "Without a review point, the decision can drift instead of being managed."
    ],
    year1: [
      "Year one is mainly about feedback: does reality match what you expected?",
      "The short-term outcome depends on whether you convert uncertainty into a controlled experiment."
    ],
    year3: [
      "By year three, the effects should be visible in habits, options, and stress levels.",
      "The decision either becomes a stable direction or a useful correction signal."
    ],
    year5: [
      "Five years out, the quality of the process matters more than the drama of the initial choice.",
      "A thoughtful review habit can make even an imperfect decision compound into better judgment."
    ]
  }
};

const highRiskKeywords = [
  "loan",
  "debt",
  "quit",
  "breakup",
  "divorce",
  "mortgage",
  "all in",
  "invest everything",
  "relocate",
  "move countries",
  "drop out",
  "fire",
  "resign"
];

const stabilizers = ["trial", "test", "part-time", "side", "savings", "backup", "plan", "mentor"];
const ambiguityWords = ["maybe", "confused", "not sure", "no idea", "stuck", "panic"];

const prefixes = [
  "My recommendation",
  "The practical move",
  "The strongest path",
  "The cleanest decision"
];

const brutalPrefixes = [
  "Brutal read",
  "Hard truth",
  "Blunt recommendation",
  "No-fluff answer"
];

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, Math.round(value)));
}

function includesAny(text: string, keywords: string[]): number {
  return keywords.reduce((count, keyword) => {
    return text.includes(keyword) ? count + 1 : count;
  }, 0);
}

function detectCategory(problem: string): DecisionCategory {
  const text = problem.toLowerCase();
  const scores = (Object.keys(profiles) as DecisionCategory[]).map((category) => ({
    category,
    score: includesAny(text, profiles[category].keywords)
  }));
  const best = scores.sort((a, b) => b.score - a.score)[0];

  return best && best.score > 0 ? best.category : "general";
}

function summarize(problem: string): string {
  const trimmed = problem.replace(/\s+/g, " ").trim();
  const clipped = trimmed.length > 120 ? `${trimmed.slice(0, 117).trim()}...` : trimmed;
  return clipped.replace(/[.?!]+$/, "");
}

function calculateRisk(problem: string, category: DecisionCategory, brutalHonesty: boolean): number {
  const text = problem.toLowerCase();
  const riskHits = includesAny(text, highRiskKeywords);
  const stabilizerHits = includesAny(text, stabilizers);
  const moneySignals = /\$|\b\d{4,}\b|salary|rent|emi|payment|income/i.test(problem) ? 6 : 0;
  const randomness = Math.floor(Math.random() * 9) - 4;

  return clamp(
    profiles[category].baseRisk + riskHits * 8 + moneySignals - stabilizerHits * 4 + randomness + (brutalHonesty ? 5 : 0)
  );
}

function calculateConfidence(problem: string, riskScore: number): number {
  const wordCount = problem.trim().split(/\s+/).filter(Boolean).length;
  const specificity = /\b(if|because|unless|after|before|within|salary|budget|partner|client)\b/i.test(problem)
    ? 8
    : 0;
  const hasNumbers = /\d/.test(problem) ? 5 : 0;
  const ambiguityPenalty = includesAny(problem.toLowerCase(), ambiguityWords) * 4;
  const lengthScore = wordCount >= 35 ? 18 : wordCount >= 18 ? 11 : wordCount >= 9 ? 5 : -3;
  const randomness = Math.floor(Math.random() * 7) - 3;

  return clamp(58 + lengthScore + specificity + hasNumbers - ambiguityPenalty - Math.max(0, riskScore - 70) / 4 + randomness);
}

function uniquePoints(points: string[], count: number): string[] {
  const shuffled = [...points].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function buildRecommendation(
  problem: string,
  category: DecisionCategory,
  riskScore: number,
  confidence: number,
  brutalHonesty: boolean
): string {
  const reflection = summarize(problem);
  const threshold = riskScore >= 68 ? "do not make this irreversible yet" : "move forward through a small reversible test";
  const confidenceNote = confidence < 68 ? "because the input still lacks detail" : "because the direction is clear enough to test";
  const opener = brutalHonesty ? pick(brutalPrefixes) : pick(prefixes);
  const categoryLine =
    category === "general"
      ? "Treat this as an experiment with a review date."
      : `This looks like a ${category} decision, so the real question is downside control.`;
  const brutalLine = brutalHonesty
    ? "If you cannot name the cost, timeline, and exit rule, you are not deciding; you are gambling with a nicer story."
    : "Define the smallest next step, the cost you accept, and the date you will review the evidence.";

  return `${opener}: ${threshold} for "${reflection}" ${confidenceNote}. ${categoryLine} ${brutalLine}`;
}

function buildPros(category: DecisionCategory, brutalHonesty: boolean): string[] {
  const profile = profiles[category];
  const common = [
    "A clear next step reduces mental noise and turns the decision into observable evidence.",
    "You can protect optionality by setting a review date before momentum becomes inertia.",
    "The decision becomes safer if you define what would make you stop or adjust."
  ];
  const brutal = brutalHonesty
    ? ["Forcing a real test will expose whether this is a serious goal or just a comforting fantasy."]
    : [];

  return uniquePoints([...profile.upside, ...common, ...brutal], 4);
}

function buildCons(category: DecisionCategory, brutalHonesty: boolean): string[] {
  const profile = profiles[category];
  const common = [
    "The hidden cost may be attention, stress, or damaged flexibility rather than the obvious price tag.",
    "If you skip a downside plan, the decision can quietly become harder to reverse.",
    "Strong emotion can make weak evidence feel convincing."
  ];
  const brutal = brutalHonesty
    ? ["Wanting the outcome badly does not mean you have earned the conditions for it to work."]
    : [];

  return uniquePoints([...profile.downside, ...common, ...brutal], 4);
}

function buildSimulation(category: DecisionCategory, riskScore: number, brutalHonesty: boolean) {
  const profile = profiles[category];
  const riskLanguage =
    riskScore >= 70
      ? "The downside is material, so the safest version includes a stop-loss rule."
      : "The risk is manageable if you keep the decision measurable.";
  const brutalLanguage = brutalHonesty
    ? "Ignoring early warning signs will be the expensive part."
    : "Regular review keeps the path adjustable.";

  return {
    year1: `${pick(profile.year1)} ${riskLanguage}`,
    year3: `${pick(profile.year3)} ${brutalLanguage}`,
    year5: pick(profile.year5)
  };
}

export async function analyzeWithMock(
  problem: string,
  options: AnalyzeOptions = {}
): Promise<DecisionAnalysis> {
  const brutalHonesty = Boolean(options.brutalHonesty);
  const category = detectCategory(problem);
  const riskScore = calculateRisk(problem, category, brutalHonesty);
  const confidence = calculateConfidence(problem, riskScore);

  return {
    recommendation: buildRecommendation(problem, category, riskScore, confidence, brutalHonesty),
    pros: buildPros(category, brutalHonesty),
    cons: buildCons(category, brutalHonesty),
    riskScore,
    confidence,
    simulation: buildSimulation(category, riskScore, brutalHonesty)
  };
}
