import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { projects } from '../src/data';
import { results } from '../src/results';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(resolve(root, file), 'utf8');
const countWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const wordForCount = (count) => countWords[count] ?? String(count);

describe('canonical results', () => {
  it('feed the project-card headline metrics', () => {
    expect(projects.find((project) => project.id === 'askmydocs').metric.value)
      .toBe(`${results.rag.latestRunScore}/10`);
    expect(projects.find((project) => project.id === 'resume-screener').metric.value)
      .toBe(`${results.lora.fineTunedAccuracy}%`);
  });

  it('derives RAG score summaries and run noise from the score list', () => {
    expect(results.rag.firstRunScore).toBe(results.rag.runScores[0]);
    expect(results.rag.latestRunScore).toBe(results.rag.runScores.at(-1));
    expect(results.rag.runCount).toBe(results.rag.runScores.length);
    expect(results.rag.runToRunNoise).toBe(Math.abs(results.rag.runScores[1] - results.rag.runScores[0]));
  });

  it('stay aligned with the static README, page metadata, and share-card source', () => {
    const readme = read('README.md');
    const index = read('index.html');
    const shareCard = read('scripts/og-card.html');

    expect(readme).toContain(`${results.lora.zeroShotAccuracy}% to ${results.lora.fineTunedAccuracy}%`);
    expect(readme).toContain(`${results.lora.baselineMeanAbsoluteError} to ${results.lora.fineTunedMeanAbsoluteError}`);
    expect(readme).toContain(`${results.rag.firstRunScore} to ${results.rag.latestRunScore} over ${wordForCount(results.rag.runCount)} runs`);
    expect(readme).toContain(`${results.askMyDocs.unitTests} tests in CI`);
    expect(index).toContain(`LoRA verdict accuracy ${results.lora.zeroShotAccuracy}% to ${results.lora.fineTunedAccuracy}%`);
    expect(index).toContain(`on ${results.lora.evalExamples} held-out examples`);
    expect(index).toContain(`score ${results.rag.firstRunScore} to ${results.rag.latestRunScore} over ${wordForCount(results.rag.runCount)} runs`);
    expect(index).toContain(`&plusmn;${results.rag.runToRunNoise} between identical runs`);
    expect(index).toContain(`RAG LLM-judge score ${results.rag.latestRunScore} out of 10, ${results.askMyDocs.unitTests} tests in CI`);
    expect(shareCard).toContain(`${results.lora.zeroShotAccuracy}% &rarr; ${results.lora.fineTunedAccuracy}%`);
    expect(shareCard).toContain(`${results.rag.latestRunScore} / 10`);
    expect(shareCard).toContain(`${results.askMyDocs.unitTests} tests`);
  });
});
