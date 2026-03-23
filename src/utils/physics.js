/**
 * Global Nuclear Arsenal Database
 * Yields in Megatons (MT)
 */
export const ARSENAL = {
    "MINUTEMAN_III": { name: "Minuteman III (USA)", yield: 0.35, count: 400 },
    "RS_28_SARMAT": { name: "RS-28 Sarmat (RUS)", yield: 10.0, count: 50 },
    "DF_41": { name: "Dongfeng-41 (CHN)", yield: 1.0, count: 100 },
    "M51_SLBM": { name: "M51 SLBM (FRA)", yield: 0.6, count: 64 },
    "TSAR_BOMBA": { name: "Tsar Bomba (LEGACY)", yield: 50.0, count: 1 }
};

/**
 * Nuclear Armed Nations & Defense Statistics
 */
export const NUCLEAR_POWERS = {
    "USA": { name: "United States", defense: 0.85, arsenal: 5500 },
    "RUS": { name: "Russian Federation", defense: 0.80, arsenal: 6200 },
    "CHN": { name: "China", defense: 0.45, arsenal: 350 },
    "FRA": { name: "France", defense: 0.30, arsenal: 290 },
    "UK": { name: "United Kingdom", defense: 0.30, arsenal: 225 },
    "PK": { name: "Pakistan", defense: 0.15, arsenal: 165 },
    "IND": { name: "India", defense: 0.25, arsenal: 160 },
    "ISR": { name: "Israel", defense: 0.90, arsenal: 90 },
    "NK": { name: "North Korea", defense: 0.10, arsenal: 45 }
};

/**
 * Detects territory of impact and terrain for educational simulation
 */
const getGeospatialContext = (lat, lng) => {
    let region = "NEUTRAL";
    let terrain = "TEMPERATE_URBAN";

    // Territory Check
    if (lat > 24 && lat < 49 && lng > -125 && lng < -66) region = "USA";
    else if (lat > 41 && lat < 81 && lng > 19 && lng < 169) region = "RUS";
    else if (lat > 18 && lat < 53 && lng > 73 && lng < 135) region = "CHN";

    // Terrain Check
    if (lat > 60) terrain = "ARCTIC_DESERT";
    else if (lat > 15 && lat < 30 && lng > -15 && lng < 35) terrain = "SAHARA_DESERT";

    return { region, terrain };
};

// Constants for normalized scaling
const ENERGY_BASE = 4.184e12; // 1 Kiloton in Joules

export const calculateBlastZones = (yieldMT) => {
    const yieldJoules = yieldMT * 1000 * ENERGY_BASE;
    // Scaling law: Radius is proportional to cube root of yield
    const baseRadius = 2.0 * Math.pow(yieldMT, 1 / 3);

    return {
        fireball: baseRadius * 0.25,
        heavyBlast: baseRadius * 0.6,
        thermal: baseRadius * 0.9,
        lightBlast: baseRadius * 1.5,
        fallout: baseRadius * 3.5,
        yieldMT: yieldMT,
        yieldJoules: yieldJoules
    };
};

/**
 * Calculates hypothetical impact statistics with Defense & Terrain Evaluation
 */
export const calculateImpactStats = (zones, location, windSpeed = 0, windDirection = 0) => {
    const areaKm2 = Math.PI * Math.pow(zones.heavyBlast, 2);
    const { region: regionKey, terrain } = getGeospatialContext(location.lat, location.lng);
    const countryData = NUCLEAR_POWERS[regionKey] || { name: regionKey, defense: 0 };

    // Check if intercepted
    const intercepted = Math.random() < countryData.defense;

    // Default Urban Baseline
    let popDensity = 8500;
    let infrastructureValue = 450000000;
    let environmentalMultiplier = 1.0;
    let envNote = "STANDARD_URBAN_ENVIRONMENT";

    if (terrain === "SAHARA_DESERT") {
        popDensity = 0.5;
        infrastructureValue = 2000000;
        environmentalMultiplier = 1.6; // High thermal
        envNote = "ATMOSPHERIC_CONDITIONS: HIGH_THERMAL_REFLECTIVITY";
    } else if (terrain === "ARCTIC_DESERT") {
        popDensity = 2.0;
        infrastructureValue = 900000000;
        environmentalMultiplier = 1.15; // High blast
        envNote = "ATMOSPHERIC_CONDITIONS: CRYOSPHERIC_SHOCK_AMPLIFICATION";
    }

    const totalCasualties = intercepted ? 0 : areaKm2 * popDensity * (zones.yieldMT / 5 + 0.8) * (1 + windSpeed / 200);
    const totalEconomicLoss = intercepted ? 50000000 : areaKm2 * infrastructureValue * (1 + zones.yieldMT / 10) * (1 + windSpeed / 400);
    const militaryLoss = intercepted ? 20000000 : totalEconomicLoss * 0.12;
    const radiationIntensity = intercepted ? 0 : 150 * Math.pow(zones.yieldMT, 0.4);

    return {
        territory: countryData.name,
        terrain,
        envNote,
        defenseStatus: intercepted ? "INTERCEPTED_BY_ABMS" : "DEFENSE_PENETRATED",
        interceptRate: countryData.defense * 100,
        affectedArea: areaKm2,
        economicImpact: totalEconomicLoss,
        populationImpact: Math.floor(totalCasualties),
        militaryLoss: militaryLoss,
        radiationSv: radiationIntensity,
        severityIndex: Math.min(100, (zones.yieldMT / 50) * 100),
        falloutPlume: calculateFalloutPlume(location, zones.fallout, windSpeed, windDirection)
    };
};

/**
 * Generates polygon coordinates for wind-drifted fallout plume
 */
export const calculateFalloutPlume = (center, radiusKm, windSpeed, windDirection) => {
    const points = [];
    const driftKm = (windSpeed * 1.5); // Drift distance based on wind speed
    const widthKm = radiusKm * 0.8;

    // Convert direction to radians (0 is north, clockwise)
    const rad = (windDirection - 90) * (Math.PI / 180);

    // Epicenter start (semi-circle)
    for (let i = 0; i <= 180; i += 30) {
        const phi = (i + windDirection - 180) * (Math.PI / 180);
        points.push({
            lat: center.lat + (radiusKm / 111) * Math.sin(phi),
            lng: center.lng + (radiusKm / (111 * Math.cos(center.lat * Math.PI / 180))) * Math.cos(phi)
        });
    }

    // Drifting tail
    const endLat = center.lat + (driftKm / 111) * Math.cos(rad);
    const endLng = center.lng + (driftKm / (111 * Math.cos(center.lat * Math.PI / 180))) * Math.sin(rad * -1);

    points.push({ lat: endLat, lng: endLng });

    return points;
};

export const getSafetyProtocols = (distanceKm, zones) => {
    if (distanceKm < zones.fireball) return ["IMMEDIATE_ACTION: FIND SUB-SURFACE SHELTER", "STAY AWAY FROM EXTERIOR WALLS"];
    if (distanceKm < zones.heavyBlast) return ["DROP AND COVER", "FACE AWAY FROM FLASH"];
    return ["STAY INDOORS", "LISTEN TO EMERGENCY BROADCASTS"];
};
