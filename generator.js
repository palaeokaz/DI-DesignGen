// ═══════════════════════════════════════════════════════════════════════
// DRAGON TRAIT GENERATOR — core logic
// Randomly picks traits per element and validates against Recognition Rule
// ═══════════════════════════════════════════════════════════════════════

// ---------------------------------------------------------------------------
// Weighted random pick from a trait category for a given element
// Probabilities: Strong 75%, Weak 20%, Negative 5%
// Never picks Non-Permitted traits.
// ---------------------------------------------------------------------------
function weightedPickFromCategory(element, category) {
    const table = ELEMENTS[element][category];
    if (!table) return null;

    const strong   = table.strong   || [];
    const weak     = table.weak     || [];
    const negative = table.negative || [];

    // Build weighted pool
    const pool = [];
    strong.forEach(t   => pool.push({ name: t, strength: "strong",   weight: 75 }));
    weak.forEach(t     => pool.push({ name: t, strength: "weak",     weight: 20 }));
    negative.forEach(t => pool.push({ name: t, strength: "negative", weight: 5  }));

    if (pool.length === 0) return null;

    const totalWeight = pool.reduce((s, p) => s + p.weight, 0);
    let roll = Math.random() * totalWeight;
    for (const entry of pool) {
        roll -= entry.weight;
        if (roll <= 0) return entry;
    }
    return pool[pool.length - 1]; // fallback
}

// ---------------------------------------------------------------------------
// Pick a random color theme for the element (always Strong)
// ---------------------------------------------------------------------------
function pickColorTheme(element) {
    const themes = COLOR_THEMES[element].strong;
    return themes[Math.floor(Math.random() * themes.length)];
}

// ---------------------------------------------------------------------------
// Pick a random theme style for the element (main or sub-theme)
// ---------------------------------------------------------------------------
function pickThemeStyle(element) {
    const themeData = THEME_STYLES[element];
    const allThemes = [themeData.main, ...themeData.subs];
    
    // 70% chance for main theme, 30% for sub-themes
    if (Math.random() < 0.7 || themeData.subs.length === 0) {
        return themeData.main;
    } else {
        return themeData.subs[Math.floor(Math.random() * themeData.subs.length)];
    }
}

// ---------------------------------------------------------------------------
// Pick a random element
// ---------------------------------------------------------------------------
function pickElement() {
    const elements = Object.keys(ELEMENTS);
    return elements[Math.floor(Math.random() * elements.length)];
}

// ---------------------------------------------------------------------------
// Main generation: picks all traits, then validates & adjusts
// ---------------------------------------------------------------------------
function generateDragon(forcedElement) {
    const element = forcedElement || pickElement();
    const MAX_ATTEMPTS = 50;

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        const result = attemptGeneration(element);
        if (result.valid) return result;
    }
    // If we somehow can't pass after 50 tries, return all-strong fallback
    return generateSafeFallback(element);
}

function attemptGeneration(element) {
    const traits = {};

    // Pick each category
    traits.colorTheme  = { name: pickColorTheme(element), strength: "strong" };
    traits.themeStyle  = { name: pickThemeStyle(element), strength: "strong" };
    traits.horns       = weightedPickFromCategory(element, "horns");
    traits.frills     = weightedPickFromCategory(element, "frills");
    traits.spurs      = weightedPickFromCategory(element, "spurs");
    traits.texture    = weightedPickFromCategory(element, "texture");
    traits.tongue     = weightedPickFromCategory(element, "tongue");
    traits.plates     = weightedPickFromCategory(element, "plates");
    traits.bodyPlates = weightedPickFromCategory(element, "bodyPlates");
    traits.build      = weightedPickFromCategory(element, "build");
    traits.height     = weightedPickFromCategory(element, "height");

    // Special trait: 40% chance of having one at all
    const specialTable = ELEMENTS[element].special;
    if (Math.random() < 0.4 && specialTable) {
        traits.special = weightedPickFromCategory(element, "special");
    } else {
        traits.special = null;
    }

    // --- Validation ---
    const validation = validate(element, traits);

    return {
        element,
        traits,
        validation,
        valid: validation.passes,
    };
}

// ---------------------------------------------------------------------------
// All-strong fallback (guaranteed to pass)
// ---------------------------------------------------------------------------
function generateSafeFallback(element) {
    const traits = {};
    traits.colorTheme = { name: pickColorTheme(element), strength: "strong" };
    traits.themeStyle = { name: pickThemeStyle(element), strength: "strong" };

    const categories = ["horns", "frills", "spurs", "texture", "tongue", "plates", "bodyPlates", "build", "height"];
    for (const cat of categories) {
        const strong = ELEMENTS[element][cat].strong;
        if (strong.length > 0) {
            const name = strong[Math.floor(Math.random() * strong.length)];
            traits[cat] = { name, strength: "strong" };
        } else {
            // No strong options — pick weak
            const weak = ELEMENTS[element][cat].weak;
            if (weak.length > 0) {
                const name = weak[Math.floor(Math.random() * weak.length)];
                traits[cat] = { name, strength: "weak" };
            } else {
                traits[cat] = null;
            }
        }
    }
    traits.special = null;
    const validation = validate(element, traits);
    return { element, traits, validation, valid: true };
}

// ---------------------------------------------------------------------------
// VALIDATION — Recognition Rule checker
// ---------------------------------------------------------------------------
function validate(element, traits) {
    const isStrong = (t) => t && t.strength === "strong";
    const isNeg    = (t) => t && t.strength === "negative";

    // Frills primary: if the dragon has "No frills" and that's Strong, spur substitutes
    let frillsForPrimary = traits.frills;
    const noFrillIsStrong = ELEMENTS[element].frills.strong.includes("No frills");
    if (traits.frills && traits.frills.name === "No frills" && noFrillIsStrong) {
        frillsForPrimary = traits.spurs; // Spur substitutes
    }

    // Primary: Color (always strong), Horns, Frills/Spurs
    const primaryStrong = [
        true, // color is always strong
        isStrong(traits.horns),
        isStrong(frillsForPrimary),
    ].filter(Boolean).length;
    const primaryTotal = 3;

    // Secondary: Build, Plates, Body Plates
    const secondaryStrong = [
        isStrong(traits.build),
        isStrong(traits.plates),
        isStrong(traits.bodyPlates),
    ].filter(Boolean).length;
    const secondaryTotal = 3;

    // Tertiary: Spurs, Height
    const tertiaryStrong = [
        isStrong(traits.spurs),
        isStrong(traits.height),
    ].filter(Boolean).length;
    const tertiaryTotal = 2;

    // Minor: Texture, Tongue
    const minorStrong = [
        isStrong(traits.texture),
        isStrong(traits.tongue),
    ].filter(Boolean).length;
    const minorTotal = 2;

    // --- Requirement checks ---
    const primaryPasses = primaryStrong >= 2;

    // Secondary: 1/3 required unless Primary 3/3
    const secondaryReq    = primaryStrong >= 3 ? 0 : 1;
    const secondaryPasses = secondaryStrong >= secondaryReq;

    // Tertiary: 1/2 required unless Primary 3/3 or Secondary 2/3+
    const tertiaryReq    = (primaryStrong >= 3 || secondaryStrong >= 2) ? 0 : 1;
    const tertiaryPasses = tertiaryStrong >= tertiaryReq;

    // Minor: 2/2 required unless Primary 3/3 or Secondary 2/3+ or Tertiary 2/2
    const minorReq    = (primaryStrong >= 3 || secondaryStrong >= 2 || tertiaryStrong >= 2) ? 1 : 2;
    const minorPasses = minorStrong >= minorReq;

    // Special: Negative specials blocked unless Primary 3/3 or Secondary 2/3+
    let specialPasses = true;
    if (traits.special && isNeg(traits.special)) {
        specialPasses = (primaryStrong >= 3 || secondaryStrong >= 2);
    }

    const passes = primaryPasses && secondaryPasses && tertiaryPasses && minorPasses && specialPasses;

    return {
        passes,
        primary:   { strong: primaryStrong,   total: primaryTotal,   required: 2, passes: primaryPasses },
        secondary: { strong: secondaryStrong, total: secondaryTotal, required: secondaryReq, passes: secondaryPasses },
        tertiary:  { strong: tertiaryStrong,  total: tertiaryTotal,  required: tertiaryReq, passes: tertiaryPasses },
        minor:     { strong: minorStrong,     total: minorTotal,     required: minorReq, passes: minorPasses },
        special:   { passes: specialPasses },
    };
}

// ---------------------------------------------------------------------------
// LINEAGE FLAVOR TEXT based on how many negative / weak traits appear
// ---------------------------------------------------------------------------
function getLineageFlavor(traits) {
    let negCount  = 0;
    let weakCount = 0;
    for (const key of Object.keys(traits)) {
        if (traits[key]) {
            if (traits[key].strength === "negative") negCount++;
            if (traits[key].strength === "weak")     weakCount++;
        }
    }

    if (negCount === 0 && weakCount === 0) {
        return "Pure elemental lineage - this dragon's bloodline has been undiluted for generations.";
    } else if (negCount === 0 && weakCount <= 2) {
        return "Strong elemental lineage with minor generic traits. Likely a well-established bloodline.";
    } else if (negCount === 1) {
        return "Mostly pure lineage with a hint of mixed heritage. A single unusual trait suggests a mixed-lineage ancestor.";
    } else if (negCount >= 2) {
        return "Visibly mixed lineage - this dragon's recent ancestors likely included other elements. Some may view these traits as signs of impurity.";
    } else {
        return "A varied mix of traits suggesting a long and complex family history.";
    }
}
