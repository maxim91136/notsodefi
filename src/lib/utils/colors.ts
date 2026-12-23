/**
 * Score Color Utilities
 *
 * Color mappings for score visualization. One scale everywhere, the same as the vault dials
 * (scoreGlow in components/ui/ScoreRing.tsx): green from 7, yellow from 4, red below.
 */

export type ScoreLevel = 'excellent' | 'good' | 'moderate' | 'concerning' | 'critical';

export function getScoreLevel(score: number): ScoreLevel {
  if (score >= 8) return 'excellent';
  if (score >= 6) return 'good';
  if (score >= 4) return 'moderate';
  if (score >= 2) return 'concerning';
  return 'critical';
}

export function getScoreLabel(score: number): string {
  const level = getScoreLevel(score);
  const labels: Record<ScoreLevel, string> = {
    excellent: 'Excellent',
    good: 'Good',
    moderate: 'Moderate',
    concerning: 'Concerning',
    critical: 'Critical',
  };
  return labels[level];
}

type Signal = 'green' | 'yellow' | 'red';
const getSignal = (score: number): Signal => (score >= 7 ? 'green' : score >= 4 ? 'yellow' : 'red');

/** Tailwind text color class */
export function getScoreTextColor(score: number): string {
  return { green: 'text-green-400', yellow: 'text-yellow-400', red: 'text-red-400' }[getSignal(score)];
}

/** Tailwind background color class */
export function getScoreBgColor(score: number): string {
  return { green: 'bg-green-500/10', yellow: 'bg-yellow-500/10', red: 'bg-red-500/10' }[getSignal(score)];
}

/** Tailwind border color class */
export function getScoreBorderColor(score: number): string {
  return { green: 'border-green-500/30', yellow: 'border-yellow-500/30', red: 'border-red-500/30' }[getSignal(score)];
}

/** Ring gradient for SVG (hue: 0=red to 120=green) */
export function getScoreHue(score: number): number {
  // Map 0-10 to 0-120 (red to green)
  return Math.round((score / 10) * 120);
}
