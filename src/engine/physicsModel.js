import { PACKAGING_MATERIALS } from '../data/packagingDatabase';

const R_GAS_CONSTANT = 8.314; // J / mol * K

/**
 * Arrhenius Temperature scaling for Oxygen Permeability
 */
export function calculateOTR(baseOTR23, temperatureC) {
  const tempK = temperatureC + 273.15;
  const tempRefK = 23 + 273.15;
  const EaPerm = 38000; // J/mol average activation energy for O2 permeation
  const factor = Math.exp((-EaPerm / R_GAS_CONSTANT) * ((1 / tempK) - (1 / tempRefK)));
  return Math.max(0.001, baseOTR23 * factor);
}

/**
 * Relative Humidity & Arrhenius Temperature scaling for Water Vapor Permeability
 */
export function calculateWVTR(baseWVTR38, temperatureC, relativeHumidity) {
  const tempK = temperatureC + 273.15;
  const tempRefK = 38 + 273.15;
  const EaWV = 42000; // J/mol activation energy for WVTR
  const rhFactor = Math.max(0.05, relativeHumidity / 90.0);
  const tempFactor = Math.exp((-EaWV / R_GAS_CONSTANT) * ((1 / tempK) - (1 / tempRefK)));
  return Math.max(0.001, baseWVTR38 * rhFactor * tempFactor);
}

/**
 * Kinetic Shelf Life Simulation Curve Generator
 */
export function simulateShelfLife(commodity, storageConditions, material) {
  const { temperature, relativeHumidity, lightExposureLux } = storageConditions;
  
  // Adjusted film permeability metrics
  const effectiveOTR = calculateOTR(material.performance.otr23C, temperature);
  const effectiveWVTR = calculateWVTR(material.performance.wvtr38C, temperature, relativeHumidity);
  
  // Q10 degradation factor
  const q10 = 2.2; // Food chemistry standard Q10 multiplier
  const tempDelta = (temperature - 4) / 10;
  const tempMultiplier = Math.pow(q10, tempDelta);
  
  // Baseline decay rate for unpackaged food
  let baseDecayRate = 0.05; // per day
  
  // Commodity-specific sensitivity weightings
  if (commodity.category === "Fresh Produce") {
    baseDecayRate = 0.08 + (commodity.characteristics.respirationRateO2 / 500);
  } else if (commodity.category === "Snack Foods") {
    baseDecayRate = 0.005; // dry crisp food
  } else if (commodity.category === "Meat & Poultry") {
    baseDecayRate = 0.12;
  } else if (commodity.category === "Dairy") {
    baseDecayRate = 0.04;
  }
  
  // Mitigation by packaging barrier
  let O2ProtectionFactor = 1.0;
  if (commodity.characteristics.maxOxygenLimit < 2.0) { // needs zero O2
    O2ProtectionFactor = 1.0 + (effectiveOTR * 0.8);
  } else if (commodity.category === "Fresh Produce") { // needs controlled O2 breathing
    const targetO2 = parseFloat(commodity.recommendedMAP.O2) || 3.0;
    if (effectiveOTR > 1000) {
      O2ProtectionFactor = 0.35; // Optimum breathing!
    } else {
      O2ProtectionFactor = 1.8; // Suffocation risk!
    }
  }

  let WVTRProtectionFactor = 1.0 + (effectiveWVTR * 0.15);
  
  let LightProtectionFactor = 1.0;
  if (commodity.characteristics.lightSensitivity.includes("Extreme") || commodity.characteristics.lightSensitivity.includes("High")) {
    LightProtectionFactor = 1.0 + ((material.performance.lightTransmissionUV / 100) * (lightExposureLux / 500));
  }

  const finalDecayRate = baseDecayRate * tempMultiplier * O2ProtectionFactor * WVTRProtectionFactor * LightProtectionFactor;
  
  // Generate 60-day or 365-day Quality Index curve
  const daysToSimulate = commodity.category === "Snack Foods" || commodity.category === "Beverages & Dry" ? 180 : 30;
  const timePoints = [];
  
  let qualityUnpackaged = 100;
  let qualityStandard = 100;
  let qualityOptimal = 100;

  const unpackagedDecay = baseDecayRate * tempMultiplier * 4.5;
  const standardDecay = finalDecayRate * 1.6;

  let estimatedShelfLifeDays = daysToSimulate;
  let shelfLifeFound = false;

  for (let day = 0; day <= daysToSimulate; day++) {
    qualityUnpackaged = Math.max(0, 100 * Math.exp(-unpackagedDecay * day));
    qualityStandard = Math.max(0, 100 * Math.exp(-standardDecay * day));
    qualityOptimal = Math.max(0, 100 * Math.exp(-finalDecayRate * day));

    if (!shelfLifeFound && qualityOptimal <= 70) {
      estimatedShelfLifeDays = day;
      shelfLifeFound = true;
    }

    timePoints.push({
      day,
      Unpackaged: parseFloat(qualityUnpackaged.toFixed(1)),
      StandardPack: parseFloat(qualityStandard.toFixed(1)),
      RecommendedPack: parseFloat(qualityOptimal.toFixed(1)),
      Threshold: 70
    });
  }

  return {
    timePoints,
    estimatedShelfLifeDays: shelfLifeFound ? estimatedShelfLifeDays : daysToSimulate,
    effectiveOTR: parseFloat(effectiveOTR.toFixed(2)),
    effectiveWVTR: parseFloat(effectiveWVTR.toFixed(2)),
    decayRate: parseFloat(finalDecayRate.toFixed(4))
  };
}

/**
 * AI Multi-Criteria Ranking & Explainability Engine
 */
export function rankPackagingSolutions(commodity, storageConditions) {
  const ranks = PACKAGING_MATERIALS.map(material => {
    const simulation = simulateShelfLife(commodity, storageConditions, material);
    
    // 1. Barrier Fit Score (0 - 100)
    let barrierScore = 80;
    if (commodity.category === "Fresh Produce") {
      if (material.id === "micro_perforated_pp") barrierScore = 98;
      else if (material.id === "pla_pbat_siox") barrierScore = 88;
      else barrierScore = 30; // Suffocation penalty
    } else if (commodity.characteristics.maxOxygenLimit <= 1.0) {
      if (material.performance.otr23C <= 1.0 && material.performance.wvtr38C <= 1.0) barrierScore = 96;
      else if (material.performance.otr23C <= 2.0) barrierScore = 80;
      else barrierScore = 40;
    }

    // 2. Shelf Life Extension Score
    const shelfLifeScore = Math.min(100, (simulation.estimatedShelfLifeDays / storageConditions.durationDays) * 75);

    // 3. Sustainability Score
    const ecoScore = material.sustainability.recyclabilityIndex;

    // 4. Cost Efficiency Score
    const costScore = Math.max(20, 100 - (material.sustainability.costPer1000PacksUSD * 0.8));

    // 5. Regulatory Score
    const regScore = material.regulations.migrationLimitPass && material.sustainability.pfasFree ? 100 : 50;

    // Weighted Overall Score
    const totalScore = parseFloat(
      ((barrierScore * 0.35) + (shelfLifeScore * 0.25) + (ecoScore * 0.20) + (costScore * 0.10) + (regScore * 0.10)).toFixed(1)
    );

    // Explainable AI (XAI) Feature Importance Attribution
    const xaiAttribution = [
      { feature: "Oxygen & Vapor Barrier Match", weight: "35%", score: barrierScore, impact: barrierScore > 80 ? "Positive" : "Negative" },
      { feature: "Target Shelf Life Extension", weight: "25%", score: Math.round(shelfLifeScore), impact: shelfLifeScore > 70 ? "Positive" : "Neutral" },
      { feature: "Circular Carbon & Eco-Score", weight: "20%", score: ecoScore, impact: ecoScore > 70 ? "Positive" : "Moderate" },
      { feature: "Unit Cost Efficiency", weight: "10%", score: Math.round(costScore), impact: "Neutral" },
      { feature: "FDA & EU Compliance Pass", weight: "10%", score: regScore, impact: "Positive" }
    ];

    return {
      material,
      simulation,
      totalScore,
      scores: {
        barrierScore,
        shelfLifeScore: Math.round(shelfLifeScore),
        ecoScore,
        costScore: Math.round(costScore),
        regScore
      },
      xaiAttribution
    };
  });

  // Sort descending by total score
  ranks.sort((a, b) => b.totalScore - a.totalScore);
  return ranks;
}
