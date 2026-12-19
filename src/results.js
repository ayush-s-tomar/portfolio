// Canonical portfolio metrics. Keep the explanatory methodology in the relevant
// project and evidence copy; update these values only when the source evals change.
const ragRunScores = [7.1, 8.1, 8.0, 8.4, 8.9, 9.3];

export const results = {
  lora: {
    zeroShotAccuracy: 17.7,
    promptedAccuracy: 18.8,
    fineTunedAccuracy: 88.5,
    baselineMeanAbsoluteError: 32.03,
    fineTunedMeanAbsoluteError: 5.39,
    evalExamples: 96,
    trainedWeightPercent: 0.44,
    rank: 16,
  },
  rag: {
    runScores: ragRunScores,
    firstRunScore: ragRunScores[0],
    latestRunScore: ragRunScores[ragRunScores.length - 1],
    runCount: ragRunScores.length,
    questions: 8,
    runToRunNoise: Math.abs(ragRunScores[1] - ragRunScores[0]),
  },
  askMyDocs: {
    unitTests: 45,
  },
  salesAgent: {
    pipelineStages: 4,
  },
  agentLoop: {
    graphNodes: 6,
  },
  portfolioMcp: {
    tools: 5,
  },
  startupScope: {
    agents: 3,
  },
};
