export const PACKAGING_MATERIALS = [
  {
    id: "pet_pe_evoh",
    name: "PET / EVOH / PE High-Barrier Laminate",
    type: "Multilayer Coextruded Laminate",
    category: "High Barrier Synthetic",
    thicknessMicrons: 70,
    layers: [
      { name: "Outer Layer: PET (Polyethylene Terephthalate)", thickness: 12, purpose: "Printability & Thermal Resistance" },
      { name: "Tie Layer: Maleic Anhydride Grafted Polyolefin", thickness: 4, purpose: "Interlayer Adhesion" },
      { name: "Core Barrier: EVOH (Ethylene Vinyl Alcohol 32% mol)", thickness: 10, purpose: "Ultra High Oxygen Barrier (OTR < 1.0)" },
      { name: "Tie Layer: Polyolefin Adhesive", thickness: 4, purpose: "Adhesion" },
      { name: "Inner Sealant: LLDPE (Linear Low Density PE)", thickness: 40, purpose: "Hermetic Heat Sealing & Food Contact" }
    ],
    performance: {
      otr23C: 0.8, // cc / m2 / 24h / atm at 23C, 0% RH
      wvtr38C: 1.2, // g / m2 / 24h at 38C, 90% RH
      co2Permeability: 3.5, // cc / m2 / 24h / atm
      lightTransmissionUV: 12.0, // % UV transmission
      tensileStrengthMPa: 85,
      sealStrengthN: 42,
      maxTemperatureC: 100
    },
    sustainability: {
      carbonFootprintGramsCO2ePerM2: 85,
      costPer1000PacksUSD: 45.0,
      recyclabilityIndex: 45, // Low due to multilayer EVOH blend
      recyclabilityGrade: "C",
      compostable: false,
      biobasedContentPct: 0,
      pfasFree: true
    },
    regulations: {
      fdaStatus: "Compliant (21 CFR 177.1630 & 177.1330)",
      euStatus: "Compliant (EU 10/2011 Annex I)",
      heavyMetalsPpm: 5,
      migrationLimitPass: true
    },
    bestSuitedFor: ["fresh_beef_steak", "artisan_cheese", "roasted_coffee_beans"]
  },
  {
    id: "mpet_pe",
    name: "Metallized PET / LLDPE Laminate",
    type: "Metallized High-Barrier Film",
    category: "Metallized Synthetic",
    thicknessMicrons: 62,
    layers: [
      { name: "Outer Layer: Metallized PET (Al-Vapor Coated 12µ)", thickness: 12, purpose: "Light Barrier & High OTR/WVTR Barrier" },
      { name: "Laminating Adhesive: Polyurethane Solventless", thickness: 3, purpose: "Structural Bonding" },
      { name: "Inner Layer: LLDPE", thickness: 47, purpose: "Toughness & Low Temp Heat Seal" }
    ],
    performance: {
      otr23C: 0.5,
      wvtr38C: 0.4,
      co2Permeability: 1.8,
      lightTransmissionUV: 0.05, // Opaque metallic shield
      tensileStrengthMPa: 110,
      sealStrengthN: 48,
      maxTemperatureC: 110
    },
    sustainability: {
      carbonFootprintGramsCO2ePerM2: 92,
      costPer1000PacksUSD: 38.0,
      recyclabilityIndex: 60,
      recyclabilityGrade: "B-",
      compostable: false,
      biobasedContentPct: 0,
      pfasFree: true
    },
    regulations: {
      fdaStatus: "Compliant (21 CFR 177.1630)",
      euStatus: "Compliant (EU 10/2011)",
      heavyMetalsPpm: 8,
      migrationLimitPass: true
    },
    bestSuitedFor: ["potato_chips", "whole_milk_powder", "roasted_coffee_beans"]
  },
  {
    id: "pla_pbat_siox",
    name: "SiOx Coated Bio-PLA / PBAT Compostable Laminate",
    type: "100% Home & Industrial Compostable Bio-Film",
    category: "Bio-Based Compostable",
    thicknessMicrons: 55,
    layers: [
      { name: "Outer Layer: Bio-PLA (Polylactic Acid 15µ)", thickness: 15, purpose: "Bio-Based Stiff Outer Surface" },
      { name: "Barrier Coating: SiOx Nano-Ceramic Deposit", thickness: 0.05, purpose: "Clear High Oxygen & Vapor Barrier" },
      { name: "Bio-Adhesive", thickness: 3, purpose: "Compostable Polyurethane" },
      { name: "Inner Sealant: PBAT Bio-Polymer Blend", thickness: 37, purpose: "Ductile Flexible Heat Seal Layer" }
    ],
    performance: {
      otr23C: 2.2,
      wvtr38C: 3.5,
      co2Permeability: 9.0,
      lightTransmissionUV: 85.0, // Highly transparent
      tensileStrengthMPa: 62,
      sealStrengthN: 32,
      maxTemperatureC: 60
    },
    sustainability: {
      carbonFootprintGramsCO2ePerM2: 42, // 50% lower carbon footprint!
      costPer1000PacksUSD: 68.0,
      recyclabilityIndex: 95, // Compostable standard
      recyclabilityGrade: "A+ (OK Compost Home Certified)",
      compostable: true,
      biobasedContentPct: 88,
      pfasFree: true
    },
    regulations: {
      fdaStatus: "Compliant (FCN Bio-Contact Approved)",
      euStatus: "Compliant (EN 13432 & EU 10/2011)",
      heavyMetalsPpm: 2,
      migrationLimitPass: true
    },
    bestSuitedFor: ["strawberries_fresh", "artisan_cheese"]
  },
  {
    id: "micro_perforated_pp",
    name: "Laser Micro-Perforated BOPP Anti-Fog Film",
    type: "Active MAP Breathing Film",
    category: "Active Respiration Film",
    thicknessMicrons: 35,
    layers: [
      { name: "BOPP Base Film (Biaxially Oriented PP)", thickness: 35, purpose: "High Clarity & Anti-Fog Coating" },
      { name: "Laser Micro-Perforations", thickness: 0, purpose: "Calibrated 60µm pores (8 pores/pack) for O2/CO2 flux equilibrium" }
    ],
    performance: {
      otr23C: 1450.0, // High OTR tailored for fresh produce respiration
      wvtr38C: 6.5,
      co2Permeability: 4200.0,
      lightTransmissionUV: 90.0,
      tensileStrengthMPa: 140,
      sealStrengthN: 28,
      maxTemperatureC: 120
    },
    sustainability: {
      carbonFootprintGramsCO2ePerM2: 32,
      costPer1000PacksUSD: 24.0,
      recyclabilityIndex: 90, // Single stream PP recycleable
      recyclabilityGrade: "A",
      compostable: false,
      biobasedContentPct: 0,
      pfasFree: true
    },
    regulations: {
      fdaStatus: "Compliant (21 CFR 177.1520)",
      euStatus: "Compliant (EU 10/2011)",
      heavyMetalsPpm: 1,
      migrationLimitPass: true
    },
    bestSuitedFor: ["strawberries_fresh"]
  },
  {
    id: "kraft_paper_al_pe",
    name: "Barrier Kraft Paper / Al-Foil / PE Pouch",
    type: "Paperboard Aluminum Foil Composite",
    category: "Paper Composite",
    thicknessMicrons: 110,
    layers: [
      { name: "Outer: Natural Unbleached Kraft Paper 60g/m²", thickness: 60, purpose: "Tactile Paper Aesthetics & Eco Perception" },
      { name: "Barrier: Aluminum Foil (Alu 7µ)", thickness: 7, purpose: "Absolute Zero Light & Permeation Barrier" },
      { name: "Tie & Sealant: PE Polyethylene 40µ", thickness: 43, purpose: "Seal Integrity & Moisture Lock" }
    ],
    performance: {
      otr23C: 0.01, // Near absolute zero
      wvtr38C: 0.01, // Near absolute zero
      co2Permeability: 0.01,
      lightTransmissionUV: 0.0,
      tensileStrengthMPa: 95,
      sealStrengthN: 55,
      maxTemperatureC: 90
    },
    sustainability: {
      carbonFootprintGramsCO2ePerM2: 115,
      costPer1000PacksUSD: 72.0,
      recyclabilityIndex: 50,
      recyclabilityGrade: "C-",
      compostable: false,
      biobasedContentPct: 52, // High paper content
      pfasFree: true
    },
    regulations: {
      fdaStatus: "Compliant (21 CFR 176.170 & 177.1520)",
      euStatus: "Compliant (EU 10/2011)",
      heavyMetalsPpm: 4,
      migrationLimitPass: true
    },
    bestSuitedFor: ["roasted_coffee_beans", "whole_milk_powder"]
  }
];
