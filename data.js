// ═══════════════════════════════════════════════════════════════════════
// DRAGON TRAIT DATABASE
// Complete trait data for all 6 elements with strength ratings & images
// ═══════════════════════════════════════════════════════════════════════

// ---------------------------------------------------------------------------
// TRAIT OPTIONS — master lists of every possible value per category
// Each option has a display name and an image path (relative to /images/)
// ---------------------------------------------------------------------------

const HORN_OPTIONS = [
    { name: "Curved horns",   img: "images/horn/curved.png"   },
    { name: "Thorned horns",  img: "images/horn/thorned.png"  },
    { name: "Branched horns", img: "images/horn/branched.png" },
    { name: "Layered horns",  img: "images/horn/layered.png"  },
    { name: "Ringed horns",   img: "images/horn/ringed.png"   },
    { name: "Jagged horns",   img: "images/horn/jagged.png"   },
    { name: "Straight horns", img: "images/horn/straight.png" },
    { name: "Angled horns",   img: "images/horn/angled.png"   },
    { name: "Antler horns",   img: "images/horn/antler.png"   },
    { name: "Cragged horns",  img: "images/horn/cragged.png"  },
    { name: "Plated horns",   img: "images/horn/plated.png"   },
];

const FRILL_OPTIONS = [
    { name: "Mimicry frill", img: "images/frill/mimicry_fire.png" }, // swapped per element
    { name: "Fur frill",     img: "images/frill/fur.png"     },
    { name: "Solid frill",   img: "images/frill/solid.png"   },
    { name: "Fin frill",     img: "images/frill/fin.png"     },
    { name: "Feather frill", img: "images/frill/feather.png" },
    { name: "Sail frill",    img: "images/frill/sail.png"    },
    { name: "Bristle frill", img: "images/frill/bristle.png" },
    { name: "No frills",     img: "images/frill/nofrill.png" },
];

const SPUR_OPTIONS = [
    { name: "Horn-matching spur", img: "images/spur/hornmatch.png"   },
    { name: "Spike spur",         img: "images/spur/spike.png"       },
    { name: "Blade spur",         img: "images/spur/blade.png"       },
    { name: "Mimicry spur",       img: "images/spur/mimicryspur.png" },
    { name: "No spurs",           img: "images/spur/nospur.png"      },
];

const TEXTURE_OPTIONS = [
    { name: "Semi-smooth texture", img: "images/horn_text/semismooth.png" },
    { name: "Semi-rough texture",  img: "images/horn_text/semirough.png"  },
    { name: "Smooth texture",      img: "images/horn_text/smooth.png"     },
    { name: "Rough texture",       img: "images/horn_text/rough.png"      },
];

const TONGUE_OPTIONS = [
    { name: "Sporked tongue",  img: "images/tongue/sporked.png"  },
    { name: "Forked tongue",   img: "images/tongue/forked.png"   },
    { name: "Round tongue",    img: "images/tongue/round.png"    },
    { name: "Sharp tongue",    img: "images/tongue/sharp.png"    },
    { name: "Diamond tongue",  img: "images/tongue/diamond.png"  },
];

const PLATE_OPTIONS = [
    { name: "Thin - no seg",   img: "images/plate/thin.png"      },
    { name: "Thin - few seg",  img: "images/plate/thin_few.png"  },
    { name: "Thin - full seg", img: "images/plate/thin_full.png" },
    { name: "Medium - full", img: "images/plate/med_full.png"  },
    { name: "Thick - full",  img: "images/plate/thick_full.png"},
];

const BODY_PLATE_OPTIONS = [
    { name: "Body plates",      img: "images/body_plate/bodyplate.png" },
    { name: "Fishscale plates", img: "images/body_plate/fishplate.png" },
    { name: "No body plates",   img: "images/body_plate/nobodyplate.png" },
];

const BUILD_OPTIONS = [
    { name: "Sleek build",   img: "images/build/sleek.png"   },
    { name: "Average build", img: "images/build/average.png" },
    { name: "Athletic build",img: "images/build/athletic.png"},
    { name: "Strong build",  img: "images/build/strong.png"  },
];

const HEIGHT_OPTIONS = [
    { name: "Below-average height", img: "images/height/belowavg.png"  },
    { name: "Average height",       img: "images/height/avgheight.png" },
    { name: "Above-average height",  img: "images/height/aboveavg.png" },
];

const SPECIAL_OPTIONS = [
    { name: "Whiskers",    img: "images/special/whiskers.png" },
    { name: "Tusks",       img: "images/special/tusk.png"     },
    { name: "Barbels",     img: "images/special/barbels.png"  },
    { name: "Webbed paws", img: "images/special/webbed.png"   },
];

// ---------------------------------------------------------------------------
// Helper: look up an option object by name from any option array
// ---------------------------------------------------------------------------
function opt(list, name) {
    const found = list.find(o => o.name === name);
    if (!found) console.warn(`Trait not found: "${name}"`);
    return found;
}

// ---------------------------------------------------------------------------
// ELEMENT COLOR THEMES  (always Strong for the matching element)
// ---------------------------------------------------------------------------
const COLOR_THEMES = {
    Fire:        { strong: ["Red", "Orange", "Yellow", "Blue", "Purple"] },
    Electricity: { strong: ["Red", "Yellow", "White", "Green", "Blue", "Purple"] },
    Ice:         { strong: ["Blue", "White", "Deep Blue", "Aqua", "Purple"] },
    Earth:       { strong: ["Green", "Brown", "Grey", "Multicolor"] },
    Wind:        { strong: ["Gray", "Teal", "Tinted", "Iridescent"] },
    Water:       { strong: ["Light Blue", "Deep Blue", "Clear"] },
};

// ---------------------------------------------------------------------------
// COLOR THEME STYLES (design themes for each element)
// ---------------------------------------------------------------------------
const THEME_STYLES = {
    Fire: {
        main: "Ignited",
        subs: ["Burning Bright", "Burning Out", "Ashen"]
    },
    Electricity: {
        main: "Daylight Storm",
        subs: ["Color Flash", "Night Thunder"]
    },
    Ice: {
        main: "Chilled",
        subs: ["Winter Sun"]
    },
    Earth: {
        main: "Wilds",
        subs: []
    },
    Wind: {
        main: "Overcast",
        subs: ["Cloudy Day", "Atmospheric"]
    },
    Water: {
        main: "Tide",
        subs: ["Pearl"]
    }
};

// ---------------------------------------------------------------------------
// MIMICRY FRILL IMAGE OVERRIDE
// Mimicry frills look different per element; swap the image path accordingly
// ---------------------------------------------------------------------------
const MIMICRY_FRILL_IMG = {
    Fire:        "images/frill/mimicry_fire.png",
    Electricity: "images/frill/mimicry_fire.png",  // fallback
    Ice:         "images/frill/mimicry_earth.png",  // fallback
    Earth:       "images/frill/mimicry_earth.png",
    Wind:        "images/frill/mimicry_fire.png",   // fallback
    Water:       "images/frill/mimicry_earth.png",  // fallback
};

function getMimicryFrill(element) {
    return {
        name: "Mimicry frill",
        img: MIMICRY_FRILL_IMG[element] || "images/frill/mimicry_fire.png"
    };
}

// ---------------------------------------------------------------------------
// ELEMENT TRAIT TABLES
// For each element, every trait category lists which options are
// strong / weak / negative.  Anything not listed is non-permitted.
// ---------------------------------------------------------------------------

const ELEMENTS = {

    // ======================================================================
    // FIRE
    // ======================================================================
    Fire: {
        horns: {
            strong:   ["Curved horns", "Thorned horns", "Branched horns", "Layered horns"],
            weak:     ["Ringed horns", "Jagged horns", "Plated horns"],
            negative: ["Straight horns", "Angled horns", "Antler horns"],
        },
        frills: {
            strong:   ["Mimicry frill", "Fur frill", "Solid frill"],
            weak:     ["Fin frill"],
            negative: ["Feather frill", "Sail frill", "Bristle frill", "No frills"],
        },
        spurs: {
            strong:   ["Horn-matching spur", "Spike spur"],
            weak:     ["No spurs"],
            negative: ["Blade spur"],
            notPermitted: ["Mimicry spur"],
        },
        texture: {
            strong:   ["Semi-smooth texture", "Semi-rough texture"],
            weak:     ["Smooth texture", "Rough texture"],
            negative: [],
        },
        tongue: {
            strong:   ["Sporked tongue"],
            weak:     [],
            negative: ["Forked tongue", "Round tongue", "Sharp tongue", "Diamond tongue"],
        },
        plates: {
            strong:   ["Thin - no seg", "Thin - few seg", "Thin - full seg", "Medium - full"],
            weak:     ["Thick - full"],
            negative: [],
        },
        bodyPlates: {
            strong:   ["No body plates"],
            weak:     ["Body plates"],
            negative: [],
            notPermitted: ["Fishscale plates"],
        },
        build: {
            strong:   ["Sleek build", "Average build", "Athletic build"],
            weak:     ["Strong build"],
            negative: [],
        },
        height: {
            strong:   ["Average height"],
            weak:     ["Below-average height", "Above-average height"],
            negative: [],
        },
        special: {
            strong:   [],
            weak:     [],
            negative: ["Whiskers", "Tusks", "Barbels"],
            notPermitted: ["Webbed paws"],
        },
    },

    // ======================================================================
    // ELECTRICITY
    // ======================================================================
    Electricity: {
        horns: {
            strong:   ["Jagged horns", "Angled horns", "Branched horns", "Layered horns", "Plated horns"],
            weak:     ["Straight horns", "Thorned horns", "Ringed horns"],
            negative: ["Curved horns", "Antler horns"],
        },
        frills: {
            strong:   ["No frills", "Solid frill", "Mimicry frill", "Fin frill"],
            weak:     [],
            negative: ["Fur frill", "Feather frill", "Sail frill", "Bristle frill"],
        },
        spurs: {
            strong:   ["Horn-matching spur", "Spike spur", "Blade spur", "Mimicry spur"],
            weak:     [],
            negative: ["No spurs"],
        },
        texture: {
            strong:   ["Semi-smooth texture", "Semi-rough texture"],
            weak:     ["Smooth texture", "Rough texture"],
            negative: [],
        },
        tongue: {
            strong:   ["Forked tongue"],
            weak:     [],
            negative: ["Sporked tongue", "Round tongue", "Sharp tongue", "Diamond tongue"],
        },
        plates: {
            strong:   ["Thin - few seg", "Thin - full seg", "Medium - full", "Thick - full"],
            weak:     ["Thin - no seg"],
            negative: [],
        },
        bodyPlates: {
            strong:   ["Body plates"],
            weak:     ["No body plates"],
            negative: [],
            notPermitted: ["Fishscale plates"],
        },
        build: {
            strong:   ["Average build", "Athletic build", "Strong build"],
            weak:     ["Sleek build"],
            negative: [],
        },
        height: {
            strong:   ["Above-average height", "Average height"],
            weak:     ["Below-average height"],
            negative: [],
        },
        special: {
            strong:   [],
            weak:     [],
            negative: ["Tusks", "Whiskers", "Barbels"],
            notPermitted: ["Webbed paws"],
        },
    },

    // ======================================================================
    // ICE
    // ======================================================================
    Ice: {
        horns: {
            strong:   ["Straight horns", "Thorned horns", "Branched horns", "Angled horns", "Cragged horns"],
            weak:     ["Jagged horns", "Curved horns"],
            negative: ["Antler horns", "Ringed horns", "Layered horns", "Plated horns"],
        },
        frills: {
            strong:   ["No frills", "Bristle frill", "Sail frill", "Mimicry frill"],
            weak:     ["Fur frill"],
            negative: ["Solid frill", "Feather frill", "Fin frill"],
        },
        spurs: {
            strong:   ["Horn-matching spur", "Mimicry spur", "Blade spur"],
            weak:     ["Spike spur"],
            negative: ["No spurs"],
        },
        texture: {
            strong:   ["Smooth texture"],
            weak:     ["Semi-smooth texture"],
            negative: ["Semi-rough texture", "Rough texture"],
        },
        tongue: {
            strong:   ["Sharp tongue", "Diamond tongue"],
            weak:     [],
            negative: ["Sporked tongue", "Forked tongue", "Round tongue"],
        },
        plates: {
            strong:   ["Thin - no seg", "Thin - few seg"],
            weak:     ["Thin - full seg"],
            negative: ["Medium - full", "Thick - full"],
        },
        bodyPlates: {
            strong:   ["No body plates"],
            weak:     [],
            negative: ["Body plates"],
            notPermitted: ["Fishscale plates"],
        },
        build: {
            strong:   ["Sleek build", "Average build"],
            weak:     ["Athletic build"],
            negative: ["Strong build"],
        },
        height: {
            strong:   ["Below-average height"],
            weak:     ["Average height"],
            negative: ["Above-average height"],
        },
        special: {
            strong:   [],
            weak:     [],
            negative: ["Whiskers", "Tusks", "Barbels"],
            notPermitted: ["Webbed paws"],
        },
    },

    // ======================================================================
    // EARTH
    // ======================================================================
    Earth: {
        horns: {
            strong:   ["Curved horns", "Branched horns", "Thorned horns", "Antler horns", "Ringed horns", "Layered horns", "Cragged horns", "Plated horns"],
            weak:     ["Straight horns", "Jagged horns", "Angled horns"],
            negative: [],
        },
        frills: {
            strong:   ["No frills", "Mimicry frill"],
            weak:     ["Fur frill", "Solid frill", "Feather frill", "Sail frill", "Bristle frill", "Fin frill"],
            negative: [],
        },
        spurs: {
            strong:   ["Horn-matching spur", "Spike spur", "Mimicry spur"],
            weak:     ["No spurs", "Blade spur"],
            negative: [],
        },
        texture: {
            strong:   ["Semi-rough texture", "Rough texture"],
            weak:     ["Smooth texture", "Semi-smooth texture"],
            negative: [],
        },
        tongue: {
            strong:   ["Round tongue"],
            weak:     [],
            negative: ["Sporked tongue", "Forked tongue", "Sharp tongue", "Diamond tongue"],
        },
        plates: {
            strong:   ["Medium - full", "Thick - full"],
            weak:     ["Thin - few seg", "Thin - full seg"],
            negative: ["Thin - no seg"],
        },
        bodyPlates: {
            strong:   ["Body plates"],
            weak:     ["No body plates"],
            negative: [],
            notPermitted: ["Fishscale plates"],
        },
        build: {
            strong:   ["Average build", "Athletic build", "Strong build"],
            weak:     ["Sleek build"],
            negative: [],
        },
        height: {
            strong:   ["Average height", "Above-average height"],
            weak:     ["Below-average height"],
            negative: [],
        },
        special: {
            strong:   ["Tusks"],
            weak:     ["Whiskers", "Barbels"],
            negative: [],
            notPermitted: ["Webbed paws"],
        },
    },

    // ======================================================================
    // WIND
    // ======================================================================
    Wind: {
        horns: {
            strong:   ["Straight horns", "Curved horns", "Branched horns"],
            weak:     ["Thorned horns"],
            negative: ["Jagged horns", "Angled horns", "Antler horns", "Ringed horns", "Layered horns", "Plated horns"],
        },
        frills: {
            strong:   ["Feather frill", "Mimicry frill"],
            weak:     ["Solid frill", "Fur frill"],
            negative: ["Sail frill", "Bristle frill", "Fin frill", "No frills"],
        },
        spurs: {
            strong:   ["Horn-matching spur", "Spike spur", "Mimicry spur"],
            weak:     ["Blade spur"],
            negative: ["No spurs"],
        },
        texture: {
            strong:   ["Smooth texture"],
            weak:     ["Semi-smooth texture"],
            negative: ["Semi-rough texture", "Rough texture"],
        },
        tongue: {
            strong:   ["Forked tongue", "Round tongue"],
            weak:     [],
            negative: ["Sporked tongue", "Sharp tongue", "Diamond tongue"],
        },
        plates: {
            strong:   ["Thin - no seg", "Thin - few seg"],
            weak:     ["Thin - full seg"],
            negative: ["Medium - full", "Thick - full"],
        },
        bodyPlates: {
            strong:   ["No body plates"],
            weak:     [],
            negative: ["Body plates"],
            notPermitted: ["Fishscale plates"],
        },
        build: {
            strong:   ["Sleek build"],
            weak:     ["Average build", "Athletic build"],
            negative: ["Strong build"],
        },
        height: {
            strong:   ["Below-average height", "Average height"],
            weak:     [],
            negative: ["Above-average height"],
        },
        special: {
            strong:   ["Whiskers"],
            weak:     [],
            negative: ["Tusks", "Barbels"],
            notPermitted: ["Webbed paws"],
        },
    },

    // ======================================================================
    // WATER
    // ======================================================================
    Water: {
        horns: {
            strong:   ["Straight horns", "Curved horns", "Branched horns"],
            weak:     [],
            negative: ["Jagged horns", "Angled horns", "Antler horns", "Ringed horns", "Layered horns", "Thorned horns", "Plated horns"],
        },
        frills: {
            strong:   ["Fin frill", "Sail frill", "Mimicry frill"],
            weak:     ["Bristle frill", "Solid frill"],
            negative: ["Fur frill", "Feather frill", "No frills"],
        },
        spurs: {
            strong:   ["Horn-matching spur", "Spike spur", "Mimicry spur"],
            weak:     ["No spurs"],
            negative: ["Blade spur"],
        },
        texture: {
            strong:   ["Smooth texture"],
            weak:     ["Semi-smooth texture"],
            negative: ["Semi-rough texture", "Rough texture"],
        },
        tongue: {
            strong:   ["Sporked tongue", "Sharp tongue", "Diamond tongue"],
            weak:     [],
            negative: ["Forked tongue", "Round tongue"],
        },
        plates: {
            strong:   ["Thin - no seg", "Thin - few seg"],
            weak:     ["Thin - full seg"],
            negative: ["Medium - full", "Thick - full"],
        },
        bodyPlates: {
            strong:   ["Fishscale plates"],
            weak:     ["No body plates"],
            negative: ["Body plates"],
        },
        build: {
            strong:   ["Sleek build", "Average build"],
            weak:     ["Athletic build"],
            negative: ["Strong build"],
        },
        height: {
            strong:   ["Below-average height"],
            weak:     ["Average height"],
            negative: ["Above-average height"],
        },
        special: {
            strong:   ["Barbels", "Webbed paws"],
            weak:     [],
            negative: ["Tusks", "Whiskers"],
        },
    },
};

// ---------------------------------------------------------------------------
// LOOKUP HELPERS — resolve a trait name to its full option object with image
// ---------------------------------------------------------------------------

const OPTION_LISTS = {
    horns:      HORN_OPTIONS,
    frills:     FRILL_OPTIONS,
    spurs:      SPUR_OPTIONS,
    texture:    TEXTURE_OPTIONS,
    tongue:     TONGUE_OPTIONS,
    plates:     PLATE_OPTIONS,
    bodyPlates: BODY_PLATE_OPTIONS,
    build:      BUILD_OPTIONS,
    height:     HEIGHT_OPTIONS,
    special:    SPECIAL_OPTIONS,
};

/**
 * Get the full trait object { name, img } for a given category + trait name.
 * Handles the special case of Mimicry frill needing element-specific art.
 */
function getTraitOption(category, traitName, element) {
    if (category === "frills" && traitName === "Mimicry frill") {
        return getMimicryFrill(element);
    }
    const list = OPTION_LISTS[category];
    if (!list) return { name: traitName, img: "" };
    return list.find(o => o.name === traitName) || { name: traitName, img: "" };
}
