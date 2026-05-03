export type DecisionSimulation = {
  year1: string;
  year3: string;
  year5: string;
};

export type DecisionAnalysis = {
  recommendation: string;
  pros: string[];
  cons: string[];
  riskScore: number;
  confidence: number;
  simulation: DecisionSimulation;
};

export type AnalyzeOptions = {
  brutalHonesty?: boolean;
};

export type StoredDecision = DecisionAnalysis & {
  id: string;
  problem: string;
  createdAt: string;
};

export type LatestDecisionPayload = {
  problem: string;
  createdAt: string;
  result: DecisionAnalysis;
};
