export const COMMODITY_DATABASE = [
  {
    id: "strawberries_fresh",
    name: "Fresh Strawberries",
    category: "Fresh Produce",
    icon: "🍓",
    characteristics: {
      moistureContent: "91.0%",
      waterActivity: 0.98,
      respirationRateO2: 35.0, // ml O2 / kg * hr at 20C
      respirationRateCO2: 42.0, // ml CO2 / kg * hr at 20C
      respirationEa: 62.5, // kJ/mol
      lipidContent: "0.3%",
      pH: 3.6,
      maxOxygenLimit: 5.0, // % optimum internal O2
      optimumCO2Limit: 12.0, // % optimum internal CO2
      lightSensitivity: "Low",
      microbialSensitivity: "High (Botrytis cinerea / Gray Mold)"
    },
    defaultStorage: {
      temperature: 4, // C
      relativeHumidity: 92, // %
      durationDays: 14,
      lightExposureLux: 100,
      targetGasO2: 3.0,
      targetGasCO2: 10.0,
      targetGasN2: 87.0
    },
    deteriorationModes: [
      { mode: "Fungal Decay (Botrytis)", criticalFactor: "High RH (>95%) + Mold Spores", riskLevel: "Critical" },
      { mode: "Respiration & Softening", criticalFactor: "Excess Oxygen (>10%) & High Temp", riskLevel: "High" },
      { mode: "Moisture Loss (Shriveling)", criticalFactor: "WVTR Permeability / Low RH", riskLevel: "High" },
      { mode: "Fermentation Off-Flavors", criticalFactor: "Anoxia (O2 < 1.0%)", riskLevel: "Moderate" }
    ],
    recommendedMAP: {
      O2: "2.0% - 5.0%",
      CO2: "10.0% - 15.0%",
      N2: "Balance",
      notes: "Requires micro-perforated bio-film to prevent moisture accumulation and anaerobic fermentation."
    }
  },
  {
    id: "potato_chips",
    name: "Crispy Potato Chips",
    category: "Snack Foods",
    icon: "🥔",
    characteristics: {
      moistureContent: "1.8%",
      waterActivity: 0.15,
      respirationRateO2: 0.0,
      respirationRateCO2: 0.0,
      respirationEa: 0.0,
      lipidContent: "34.5%",
      pH: 6.1,
      maxOxygenLimit: 1.0, // Requires < 1.0% O2 to prevent rancidity
      optimumCO2Limit: 0.0,
      lightSensitivity: "Extreme (UV-driven lipid photo-oxidation)",
      microbialSensitivity: "Low (Water activity too low for growth)"
    },
    defaultStorage: {
      temperature: 23,
      relativeHumidity: 65,
      durationDays: 180,
      lightExposureLux: 800,
      targetGasO2: 0.5,
      targetGasCO2: 0.0,
      targetGasN2: 99.5
    },
    deteriorationModes: [
      { mode: "Lipid Oxidation / Hexanal Rancidity", criticalFactor: "Oxygen headspace + Light exposure", riskLevel: "Critical" },
      { mode: "Loss of Crispness / Soggy Texture", criticalFactor: "Water activity increase (>0.35 aw)", riskLevel: "Critical" },
      { mode: "Physical Mechanical Crushing", criticalFactor: "Lack of nitrogen pouch cushion", riskLevel: "High" }
    ],
    recommendedMAP: {
      O2: "< 0.5%",
      CO2: "0%",
      N2: "99.5%",
      notes: "Requires high barrier metallized foil/film (WVTR < 0.5, OTR < 1.0) with N2 gas flush."
    }
  },
  {
    id: "fresh_beef_steak",
    name: "Fresh Red Beef Steak",
    category: "Meat & Poultry",
    icon: "🥩",
    characteristics: {
      moistureContent: "74.0%",
      waterActivity: 0.99,
      respirationRateO2: 0.0,
      respirationRateCO2: 0.0,
      respirationEa: 0.0,
      lipidContent: "8.5%",
      pH: 5.6,
      maxOxygenLimit: 80.0, // High O2 keeps oxymyoglobin bright red!
      optimumCO2Limit: 20.0, // CO2 inhibits Pseudomonas
      lightSensitivity: "Moderate (Metmyoglobin browning under fluorescent light)",
      microbialSensitivity: "Extreme (Pseudomonas spp., L. monocytogenes)"
    },
    defaultStorage: {
      temperature: 2,
      relativeHumidity: 88,
      durationDays: 21,
      lightExposureLux: 300,
      targetGasO2: 70.0,
      targetGasCO2: 30.0,
      targetGasN2: 0.0
    },
    deteriorationModes: [
      { mode: "Bacterial Spoilage (Pseudomonas)", criticalFactor: "Temperature abuse & CO2 depletion", riskLevel: "Critical" },
      { mode: "Myoglobin Oxidation (Brown Meat)", criticalFactor: "Oxygen drop below 60%", riskLevel: "High" },
      { mode: "Drip Loss & Exudate", criticalFactor: "Purge accumulation & film pressure", riskLevel: "Moderate" }
    ],
    recommendedMAP: {
      O2: "70.0% - 80.0%",
      CO2: "20.0% - 30.0%",
      N2: "0%",
      notes: "High oxygen MAP maintains blooming red color while CO2 controls psychrotrophic bacterial growth."
    }
  },
  {
    id: "roasted_coffee_beans",
    name: "Whole Roasted Coffee Beans",
    category: "Beverages & Dry",
    icon: "☕",
    characteristics: {
      moistureContent: "2.5%",
      waterActivity: 0.20,
      respirationRateO2: 0.0,
      respirationRateCO2: -150.0, // Off-gassing CO2 release (10L CO2/kg coffee!)
      respirationEa: 0.0,
      lipidContent: "15.0%",
      pH: 5.0,
      maxOxygenLimit: 0.5,
      optimumCO2Limit: 0.0,
      lightSensitivity: "High (Stale aroma volatiles, kahweol oxidation)",
      microbialSensitivity: "Negligible"
    },
    defaultStorage: {
      temperature: 22,
      relativeHumidity: 60,
      durationDays: 365,
      lightExposureLux: 500,
      targetGasO2: 0.2,
      targetGasCO2: 5.0,
      targetGasN2: 94.8
    },
    deteriorationModes: [
      { mode: "Loss of Volatile Aromas / Staling", criticalFactor: "Oxygen ingress & degassing burst", riskLevel: "Critical" },
      { mode: "Coffee Oil Oxidation", criticalFactor: "Headspace O2 & light", riskLevel: "High" },
      { mode: "Pack Rupture from CO2 Degassing", criticalFactor: "Lack of one-way degassing valve", riskLevel: "Critical" }
    ],
    recommendedMAP: {
      O2: "< 0.5%",
      CO2: "0%",
      N2: "100% Flush",
      notes: "High barrier aluminum/EVOH laminate equipped with a 1-way degassing valve."
    }
  },
  {
    id: "whole_milk_powder",
    name: "Whole Milk Powder",
    category: "Dairy",
    icon: "🥛",
    characteristics: {
      moistureContent: "3.0%",
      waterActivity: 0.25,
      respirationRateO2: 0.0,
      respirationRateCO2: 0.0,
      respirationEa: 0.0,
      lipidContent: "26.5%",
      pH: 6.6,
      maxOxygenLimit: 1.0,
      optimumCO2Limit: 0.0,
      lightSensitivity: "Extreme (Riboflavin catalyzed photo-oxidation / cardboard flavor)",
      microbialSensitivity: "Low"
    },
    defaultStorage: {
      temperature: 25,
      relativeHumidity: 50,
      durationDays: 540,
      lightExposureLux: 1000,
      targetGasO2: 0.5,
      targetGasCO2: 0.0,
      targetGasN2: 99.5
    },
    deteriorationModes: [
      { mode: "Caking & Lactose Crystallization", criticalFactor: "Moisture absorption (aw > 0.40)", riskLevel: "Critical" },
      { mode: "Oxidative Rancidity & Off-Flavors", criticalFactor: "Oxygen exposure & light", riskLevel: "Critical" },
      { mode: "Maillard Browning", criticalFactor: "High storage temperature & moisture", riskLevel: "High" }
    ],
    recommendedMAP: {
      O2: "< 1.0%",
      CO2: "0%",
      N2: "99.0%",
      notes: "Requires zero light transmission (< 0.01%) and extreme WVTR barrier (< 0.1 g/m2/day)."
    }
  },
  {
    id: "artisan_cheese",
    name: "Aged Cheddar Cheese",
    category: "Dairy",
    icon: "🧀",
    characteristics: {
      moistureContent: "37.0%",
      waterActivity: 0.94,
      respirationRateO2: 0.5, // Slow mold respiration
      respirationRateCO2: 1.2,
      respirationEa: 45.0,
      lipidContent: "33.0%",
      pH: 5.2,
      maxOxygenLimit: 0.2, // Vacuum or zero O2 stops surface mold
      optimumCO2Limit: 40.0,
      lightSensitivity: "High (Light-activated oxidation of fat)",
      microbialSensitivity: "High (Penicillium mold, yeast)"
    },
    defaultStorage: {
      temperature: 4,
      relativeHumidity: 80,
      durationDays: 120,
      lightExposureLux: 200,
      targetGasO2: 0.1,
      targetGasCO2: 30.0,
      targetGasN2: 69.9
    },
    deteriorationModes: [
      { mode: "Surface Mold Spoilage", criticalFactor: "Oxygen presence (>0.5%)", riskLevel: "Critical" },
      { mode: "Oil Exudation / Fat Bleeding", criticalFactor: "Temperature elevation (>15C)", riskLevel: "High" },
      { mode: "Rind Drying / Moisture Loss", criticalFactor: "High WVTR material", riskLevel: "High" }
    ],
    recommendedMAP: {
      O2: "< 0.2%",
      CO2: "30.0% - 40.0%",
      N2: "60.0% - 70.0%",
      notes: "Thermoformed EVOH shrink pouch or flush MAP to prevent surface mold and oil weeping."
    }
  }
];
