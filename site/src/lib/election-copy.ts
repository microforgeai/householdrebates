import rawElectionCopy from '../data/election-copy.json';
import rawRuleStatus from '../data/rule-status.json';

export type ElectionOutcome = 'pending' | 'kept' | 'under-review' | 'mixed';

export interface ElectionSurface {
  surface: string;
  where: string;
  pending: string;
  pendingSha256: string;
  kept: string;
  'under-review': string;
  sourceIds: {
    pending: string[];
    kept: string[];
    'under-review': string[];
  };
}

export const ELECTION_COPY = rawElectionCopy as Record<string, ElectionSurface>;

export function getElectionOutcome(
  ruleStatus: { electionWatch?: { outcome?: string } } = rawRuleStatus,
): ElectionOutcome {
  const raw = ruleStatus?.electionWatch?.outcome;
  if (raw === 'kept' || raw === 'under-review' || raw === 'pending' || raw === 'mixed') {
    return raw;
  }
  return 'pending';
}

export function getElectionSurface(id: string): ElectionSurface {
  const surface = ELECTION_COPY[id];
  if (!surface) {
    throw new Error(`Unknown election copy surface id: "${id}"`);
  }
  return surface;
}

export function getElectionCopyText(
  id: string,
  outcome: ElectionOutcome = getElectionOutcome(),
): string {
  if (outcome === 'mixed') {
    throw new Error(
      `getElectionCopyText("${id}", "mixed") is invalid: outcome "mixed" has no single election-copy variant; use the page or rules-meta.json text directly.`,
    );
  }
  const surface = getElectionSurface(id);
  return surface[outcome];
}
