// ═══════════════════════════════════════════════════════════════════════
// APP.JS — UI wiring for Dragon Trait Generator
// ═══════════════════════════════════════════════════════════════════════

// Color mapping for element colors to hex values
const COLOR_MAP = {
    // Fire colors
    "Red":       "#e63946",
    "Orange":    "#f77f00",
    "Yellow":    "#fcbf49",
    "Blue":      "#457b9d",  // Blue fire
    "Purple":    "#9d4edd",
    
    // Ice colors
    "White":     "#f8f9fa",
    "Deep Blue": "#1e3a5f",
    "Aqua":      "#48cae4",
    
    // Earth colors
    "Green":     "#588157",
    "Brown":     "#6c584c",
    "Grey":      "#6c757d",
    "Multicolor": "linear-gradient(135deg, #588157, #6c584c, #6c757d)",
    
    // Electricity colors (some overlap with fire)
    
    // Water colors
    "Light Blue": "#90e0ef",
    "Clear":      "#caf0f8",
    
    // Wind colors
    "Gray":       "#adb5bd",
    "Teal":       "#8ecae6",
    "Tinted":     "#dee2e6",
    "Iridescent": "linear-gradient(135deg, #ffd6ff, #c8b6ff, #b8e0d2)",
};

const ELEMENT_ICONS = {
    Fire:        "",
    Electricity: "",
    Ice:         "",
    Earth:       "",
    Wind:        "",
    Water:       "",
};

const ELEMENT_CLASSES = {
    Fire:        "element-fire",
    Electricity: "element-electricity",
    Ice:         "element-ice",
    Earth:       "element-earth",
    Wind:        "element-wind",
    Water:       "element-water",
};

// Friendly labels for trait categories
const CATEGORY_LABELS = {
    colorTheme: "Element Colour",
    themeStyle: "Colour Theme",
    horns:      "Horns",
    frills:     "Frills",
    spurs:      "Spurs",
    texture:    "Horn Texture",
    tongue:     "Tongue",
    plates:     "Belly Plates",
    bodyPlates: "Body Plates",
    build:      "Build",
    height:     "Height",
    special:    "Special Trait",
};

// Which tier each category belongs to (for card badge)
const CATEGORY_TIER = {
    colorTheme: "Element",
    themeStyle: "Theme",
    horns:      "Primary",
    frills:     "Primary",
    build:      "Secondary",
    plates:     "Secondary",
    bodyPlates: "Secondary",
    spurs:      "Tertiary",
    height:     "Tertiary",
    texture:    "Minor",
    tongue:     "Minor",
    special:    "Special",
};

// Display order
const DISPLAY_ORDER = [
    "colorTheme", "themeStyle", "horns", "frills", "spurs",
    "build", "height", "plates", "bodyPlates", "texture", "tongue", "special"
];

// ---------------------------------------------------------------------------
// Generate button handler
// ---------------------------------------------------------------------------
function onGenerate() {
    const select  = document.getElementById("element-select");
    const chosen  = select.value;
    const element = chosen === "random" ? null : chosen;

    const dragon = generateDragon(element);
    renderDragon(dragon);
}

// ---------------------------------------------------------------------------
// Render a generated dragon to the page
// ---------------------------------------------------------------------------
function renderDragon(dragon) {
    const result = document.getElementById("result");
    result.classList.remove("hidden");

    // Remove old element classes
    Object.values(ELEMENT_CLASSES).forEach(c => result.classList.remove(c));
    result.classList.add(ELEMENT_CLASSES[dragon.element]);

    // Element badge
    document.getElementById("element-icon").textContent = ELEMENT_ICONS[dragon.element];
    document.getElementById("element-name").textContent = dragon.element + " Dragon";

    // Set dynamic color CSS variables for gradients
    const colorName = dragon.traits.colorTheme.name;
    const colorValue = COLOR_MAP[colorName];
    
    if (colorValue) {
        if (colorValue.startsWith("linear-gradient")) {
            // For multicolor/iridescent, use the gradient directly as the background
            result.style.setProperty("--dynamic-color", "transparent");
            result.style.setProperty("--dynamic-color-glow", "transparent");
            result.style.setProperty("--dynamic-gradient", colorValue);
        } else {
            // For solid colors, create gradient from glow to solid color
            result.style.setProperty("--dynamic-color", colorValue);
            // Create a glow effect by converting hex to rgba
            const glowColor = hexToRgba(colorValue, 0.3);
            result.style.setProperty("--dynamic-color-glow", glowColor);
            result.style.setProperty("--dynamic-gradient", `linear-gradient(135deg, ${glowColor}, ${colorValue})`);
        }
    }

    // Lineage flavor
    document.getElementById("lineage-text").textContent = getLineageFlavor(dragon.traits);

    // Scoreboard
    renderScoreboard(dragon.validation);

    // Trait cards
    renderTraitCards(dragon.element, dragon.traits);
}

// ---------------------------------------------------------------------------
// Scoreboard: show Primary 2/3 ✓ etc.
// ---------------------------------------------------------------------------
function renderScoreboard(v) {
    const container = document.getElementById("scoreboard");

    const tiers = [
        { label: "Primary",   data: v.primary   },
        { label: "Secondary", data: v.secondary  },
        { label: "Tertiary",  data: v.tertiary   },
        { label: "Minor",     data: v.minor      },
    ];

    container.innerHTML = tiers.map(t => {
        const icon = t.data.passes ? "✅" : "⚠️";
        const cls  = t.data.passes ? "score-pass" : "score-fail";
        return `<span class="score-chip ${cls}">${t.label}: ${t.data.strong}/${t.data.total} ${icon}</span>`;
    }).join("");
}

// ---------------------------------------------------------------------------
// Trait cards grid
// ---------------------------------------------------------------------------
function renderTraitCards(element, traits) {
    const grid = document.getElementById("traits-grid");
    grid.innerHTML = "";

    for (const key of DISPLAY_ORDER) {
        const trait = traits[key];
        if (!trait) continue; // skip unset (e.g. no special)

        const card = document.createElement("div");
        card.className = `trait-card strength-${trait.strength}`;

        // Get image info
        const option = (key === "colorTheme" || key === "themeStyle")
            ? null
            : getTraitOption(key, trait.name, element);

        const tierBadge  = CATEGORY_TIER[key] || "";
        const strengthLabel = trait.strength.charAt(0).toUpperCase() + trait.strength.slice(1);
        
        // Hide strength badge for colorTheme and themeStyle (always strong, no need to show)
        const showStrengthBadge = (key !== "colorTheme" && key !== "themeStyle");

        let imgHTML = "";
        if (option && option.img) {
            imgHTML = `<div class="trait-img-wrap"><img src="${option.img}" alt="${trait.name}" class="trait-img" loading="lazy" /></div>`;
        } else if (key === "colorTheme") {
            imgHTML = `<div class="trait-img-wrap color-swatch"><span class="color-label"></span></div>`;
        } else if (key === "themeStyle") {
            imgHTML = `<div class="trait-img-wrap theme-placeholder"><span class="theme-icon">🎨</span></div>`;
        }

        // For colorTheme, just show the color name (element shown in card, not trait name)
        const displayName = key === "colorTheme" 
            ? trait.name
            : trait.name;

        card.innerHTML = `
            <div class="trait-header">
                <span class="trait-tier">${tierBadge}</span>
                ${showStrengthBadge ? `<span class="trait-strength-badge badge-${trait.strength}">${strengthLabel}</span>` : ''}
            </div>
            ${imgHTML}
            <div class="trait-info">
                <h3 class="trait-category">${CATEGORY_LABELS[key] || key}</h3>
                <p class="trait-value">${trait.name}</p>
            </div>
        `;

        grid.appendChild(card);
    }
}

// ---------------------------------------------------------------------------
// Helper: Convert hex color to rgba
// ---------------------------------------------------------------------------
function hexToRgba(hex, alpha) {
    // Remove # if present
    hex = hex.replace('#', '');
    
    // Parse hex values
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// ---------------------------------------------------------------------------
// Keyboard shortcut: Space / Enter to re-generate
// ---------------------------------------------------------------------------
document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && e.target === document.body) {
        e.preventDefault();
        onGenerate();
    }
});
