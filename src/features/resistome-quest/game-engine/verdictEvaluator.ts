import {
  BranchTestId,
  EndingTier,
  VerdictClaimFeedback,
  VerdictEvaluation,
  VerdictSubmission,
} from './types';

export function evaluateVerdict(
  submission: VerdictSubmission,
  orderedTests: BranchTestId[],
  collectedClues: string[]
): VerdictEvaluation {
  const claims: VerdictClaimFeedback[] = [];
  let score = 0;

  const hasSynergy = orderedTests.includes('clavulanate_synergy') || collectedClues.includes('clue_clavulanate_synergy');
  const hasEffluxTest = orderedTests.includes('efflux_inhibitor') || collectedClues.includes('clue_efflux_minor');
  const hasPlasmid = orderedTests.includes('conjugation_plasmid') || collectedClues.includes('clue_plasmid_conjugation');
  const hasAst = collectedClues.includes('clue_ast_pattern');

  // 1. Primary Mechanism Claim
  if (submission.primaryMechanism === 'esbl') {
    if (hasSynergy && hasAst) {
      claims.push({
        id: 'claim_primary',
        labelKey: 'verdict.eval.claims.primary.label',
        category: 'supported',
        explanationKey: 'verdict.eval.claims.primary.esblSupported',
      });
      score += 35;
    } else {
      claims.push({
        id: 'claim_primary',
        labelKey: 'verdict.eval.claims.primary.label',
        category: 'uncertain',
        explanationKey: 'verdict.eval.claims.primary.esblUncertain',
      });
      score += 18;
    }
  } else if (submission.primaryMechanism === 'ampc') {
    claims.push({
      id: 'claim_primary',
      labelKey: 'verdict.eval.claims.primary.label',
      category: 'not_supported',
      explanationKey: 'verdict.eval.claims.primary.ampcWrong',
    });
  } else if (submission.primaryMechanism === 'carbapenemase') {
    claims.push({
      id: 'claim_primary',
      labelKey: 'verdict.eval.claims.primary.label',
      category: 'not_supported',
      explanationKey: 'verdict.eval.claims.primary.carbWrong',
    });
  } else if (submission.primaryMechanism === 'efflux') {
    claims.push({
      id: 'claim_primary',
      labelKey: 'verdict.eval.claims.primary.label',
      category: 'not_supported',
      explanationKey: 'verdict.eval.claims.primary.effluxWrong',
    });
  } else {
    claims.push({
      id: 'claim_primary',
      labelKey: 'verdict.eval.claims.primary.label',
      category: 'not_supported',
      explanationKey: 'verdict.eval.claims.primary.targetWrong',
    });
  }

  // 2. Plasmid / Horizontal Transfer Support Claim
  const citedPlasmid = submission.supportingClueIds.includes('clue_plasmid_conjugation');
  if (hasPlasmid && citedPlasmid && submission.primaryMechanism === 'esbl') {
    claims.push({
      id: 'claim_plasmid',
      labelKey: 'verdict.eval.claims.plasmid.label',
      category: 'supported',
      explanationKey: 'verdict.eval.claims.plasmid.supported',
    });
    score += 20;
  } else if (hasPlasmid && !citedPlasmid) {
    claims.push({
      id: 'claim_plasmid',
      labelKey: 'verdict.eval.claims.plasmid.label',
      category: 'uncertain',
      explanationKey: 'verdict.eval.claims.plasmid.missedCitation',
    });
    score += 10;
  } else {
    claims.push({
      id: 'claim_plasmid',
      labelKey: 'verdict.eval.claims.plasmid.label',
      category: 'uncertain',
      explanationKey: 'verdict.eval.claims.plasmid.missingTest',
    });
  }

  // 3. Alternative Mechanisms: Carbapenemase
  if (submission.alternativeRatings.carbapenemase === 'not_supported') {
    claims.push({
      id: 'claim_carb',
      labelKey: 'verdict.eval.claims.carb.label',
      category: 'supported',
      explanationKey: 'verdict.eval.claims.carb.correct',
    });
    score += 15;
  } else {
    claims.push({
      id: 'claim_carb',
      labelKey: 'verdict.eval.claims.carb.label',
      category: 'not_supported',
      explanationKey: 'verdict.eval.claims.carb.wrong',
    });
  }

  // 4. Alternative Mechanisms: Efflux Pumps
  if (submission.alternativeRatings.efflux === 'uncertain') {
    claims.push({
      id: 'claim_efflux',
      labelKey: 'verdict.eval.claims.efflux.label',
      category: hasEffluxTest ? 'supported' : 'uncertain',
      explanationKey: hasEffluxTest
        ? 'verdict.eval.claims.efflux.correctWithTest'
        : 'verdict.eval.claims.efflux.correctWithoutTest',
    });
    score += hasEffluxTest ? 15 : 10;
  } else {
    claims.push({
      id: 'claim_efflux',
      labelKey: 'verdict.eval.claims.efflux.label',
      category: 'not_supported',
      explanationKey: 'verdict.eval.claims.efflux.wrong',
    });
  }

  // 5. Alternative Mechanisms: AmpC & Target Modification
  const ampcGood = submission.alternativeRatings.ampc === 'not_supported' || submission.alternativeRatings.ampc === 'uncertain';
  const targetGood = submission.alternativeRatings.target_mod === 'not_supported';
  if (ampcGood && targetGood) {
    claims.push({
      id: 'claim_other_alts',
      labelKey: 'verdict.eval.claims.otherAlts.label',
      category: 'supported',
      explanationKey: 'verdict.eval.claims.otherAlts.correct',
    });
    score += 10;
  } else {
    claims.push({
      id: 'claim_other_alts',
      labelKey: 'verdict.eval.claims.otherAlts.label',
      category: 'not_supported',
      explanationKey: 'verdict.eval.claims.otherAlts.wrong',
    });
  }

  // 6. Epistemic Certainty Calibration
  const allThreeTests = hasSynergy && hasEffluxTest && hasPlasmid;
  if (submission.certainty === 'well_supported' && allThreeTests && submission.primaryMechanism === 'esbl') {
    claims.push({
      id: 'claim_certainty',
      labelKey: 'verdict.eval.claims.certainty.label',
      category: 'supported',
      explanationKey: 'verdict.eval.claims.certainty.calibrated',
    });
    score += 5;
  } else if (submission.certainty === 'conclusive' && !allThreeTests) {
    claims.push({
      id: 'claim_certainty',
      labelKey: 'verdict.eval.claims.certainty.label',
      category: 'not_supported',
      explanationKey: 'verdict.eval.claims.certainty.overstated',
    });
    score = Math.max(0, score - 10);
  } else if (submission.certainty === 'preliminary' && orderedTests.length < 2) {
    claims.push({
      id: 'claim_certainty',
      labelKey: 'verdict.eval.claims.certainty.label',
      category: 'uncertain',
      explanationKey: 'verdict.eval.claims.certainty.honestPreliminary',
    });
    score += 5;
  } else {
    claims.push({
      id: 'claim_certainty',
      labelKey: 'verdict.eval.claims.certainty.label',
      category: 'uncertain',
      explanationKey: 'verdict.eval.claims.certainty.moderate',
    });
  }

  let endingTier: EndingTier;
  let roviSummaryKey: string;
  let novaClosingKey: string;

  if (submission.primaryMechanism === 'esbl' && hasSynergy && hasPlasmid && score >= 75 && !submission.rushedSubmission) {
    endingTier = 'quiet_confirmation';
    roviSummaryKey = 'verdict.endings.quietConfirmation.rovi';
    novaClosingKey = 'verdict.endings.quietConfirmation.nova';
  } else if (submission.primaryMechanism === 'esbl' && score >= 45) {
    endingTier = 'promising_lead';
    roviSummaryKey = 'verdict.endings.promisingLead.rovi';
    novaClosingKey = 'verdict.endings.promisingLead.nova';
  } else {
    endingTier = 'back_to_bench';
    roviSummaryKey = 'verdict.endings.backToBench.rovi';
    novaClosingKey = 'verdict.endings.backToBench.nova';
  }

  return {
    endingTier,
    score: Math.min(100, score),
    claims,
    roviSummaryKey,
    novaClosingKey,
  };
}
