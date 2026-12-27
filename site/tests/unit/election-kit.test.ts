import { describe, expect, it } from 'vitest';
import rawElectionCopy from '../../src/data/election-copy.json';
import rawRuleStatus from '../../src/data/rule-status.json';
import { ELECTION_COPY, getElectionCopyText, getElectionOutcome } from '../../src/lib/election-copy';
import { resolveElectionWatchNotice } from '../../src/lib/rule-status';
import { loadSourcesMap, validateElectionKit } from '../../scripts/check-election.mjs';

describe('Prompt 47 election-day kit', () => {
  it('uses outcome="mixed" and resolves all 11 surfaces for pending, kept, and under-review', () => {
    expect(getElectionOutcome()).toBe('mixed');
    expect(() => getElectionCopyText('checker-rw-8', 'mixed')).toThrow(/no single election-copy variant/);
    const ids = Object.keys(ELECTION_COPY);
    expect(ids.length).toBeGreaterThanOrEqual(11);

    for (const id of ids) {
      const pending = getElectionCopyText(id, 'pending');
      const kept = getElectionCopyText(id, 'kept');
      const underReview = getElectionCopyText(id, 'under-review');
      expect(pending.length).toBeGreaterThan(20);
      expect(kept).toContain('Since the election, the Victorian Government has confirmed');
      expect(underReview).toContain('After the 28 November 2026 election, the Victorian Government has said it will');
      expect(pending).not.toBe(kept);
      expect(pending).not.toBe(underReview);
    }

    const keptNotice = resolveElectionWatchNotice(
      {
        electionWatch: {
          ...rawRuleStatus.electionWatch,
          status: 'pending' as const,
          outcome: 'kept' as const,
          checkedOn: '2026-12-01',
          verifiedOn: '2026-12-01',
          verifiedBy: 'Gurinder Singh',
        },
      },
      new Date('2026-12-01T00:00:00Z'),
    );
    expect(keptNotice.message).toBe(getElectionCopyText('home-election-notice', 'kept'));
  });

  it('passes check-election in committed pending state', () => {
    const errors = validateElectionKit({
      ruleStatus: rawRuleStatus,
      electionCopy: rawElectionCopy,
      sourcesMap: loadSourcesMap(),
    });
    expect(errors).toEqual([]);
  });

  it('blocks switching when verifiedOn is missing, placeholders remain, or sources are stale', () => {
    const sourcesMap = loadSourcesMap();
    const copyClean = Object.fromEntries(
      Object.entries(rawElectionCopy).map(([id, surf]) => [
        id,
        {
          ...surf,
          kept: surf.kept
            .replace(/<<WHAT>>/g, 'the 2027 electrification rules')
            .replace(/<<DATE>>/g, '1 Dec 2026')
            .replace(/<<SOURCE>>/g, 'Energy Victoria'),
        },
      ]),
    );

    // 1. Missing verifiedOn + placeholders still present
    const errMissingVerified = validateElectionKit({
      ruleStatus: {
        electionWatch: { ...rawRuleStatus.electionWatch, outcome: 'kept', verifiedOn: null, verifiedBy: null },
      },
      electionCopy: rawElectionCopy,
      sourcesMap,
    });
    expect(errMissingVerified.some((e: string) => e.includes('verifiedOn'))).toBe(true);
    expect(errMissingVerified.some((e: string) => e.includes('verifiedBy'))).toBe(true);
    expect(errMissingVerified.some((e: string) => e.includes('placeholder'))).toBe(true);

    // 2. Clean copy + valid verifiedOn/verifiedBy, but stale source (checkedOn < 2026-11-29)
    const errStaleSource = validateElectionKit({
      ruleStatus: {
        electionWatch: {
          ...rawRuleStatus.electionWatch,
          outcome: 'kept',
          verifiedOn: '2026-12-01',
          verifiedBy: 'Gurinder Singh',
        },
      },
      electionCopy: copyClean,
      sourcesMap,
    });
    expect(errStaleSource.some((e: string) => e.includes('must be >= 2026-11-29'))).toBe(true);

    // 3. Fresh sources + clean copy + valid verifiedOn/verifiedBy -> passes
    const freshSources = new Map(
      [...sourcesMap.entries()].map(([id, src]) => [id, { ...src, checkedOn: '2026-12-01' }]),
    );
    const errClean = validateElectionKit({
      ruleStatus: {
        electionWatch: {
          ...rawRuleStatus.electionWatch,
          outcome: 'kept',
          verifiedOn: '2026-12-01',
          verifiedBy: 'Gurinder Singh',
        },
      },
      electionCopy: copyClean,
      sourcesMap: freshSources,
    });
    expect(errClean).toEqual([]);
  });
});
