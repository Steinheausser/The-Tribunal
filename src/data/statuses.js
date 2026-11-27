/**
 * The Tribunal - Status Effects Data
 * Physical and mental states that modify skills
 * 
 * Each status has:
 * - name: Flavor name (shown when active)
 * - simpleName: Plain name (shown when inactive, used by voices)
 * - icon: FontAwesome class
 */

export const STATUS_EFFECTS = {
    // ═══════════════════════════════════════════════════════════════
    // PHYSICAL STATUS EFFECTS
    // ═══════════════════════════════════════════════════════════════
    liquid_courage: {
        id: 'liquid_courage',
        name: 'Liquid Courage',
        simpleName: 'Drunk',
        icon: 'fa-solid fa-wine-bottle',
        category: 'physical',
        description: 'The world softens at the edges. Liquid bravery courses through you. Everything makes more sense now.',
        boosts: ['electrochemistry', 'inland_empire', 'drama', 'suggestion', 'physical_instrument'],
        debuffs: ['logic', 'hand_eye_coordination', 'reaction_speed', 'composure'],
        difficultyMod: 2,
        keywords: ['drunk', 'intoxicated', 'wasted', 'tipsy', 'booze', 'liquor', 'alcohol', 'drinking'],
        ancientVoice: null,
        intrusiveBoost: ['electrochemistry', 'inland_empire']
    },
    stimulants: {
        id: 'stimulants',
        name: 'Chemical Clarity',
        simpleName: 'Stimmed',
        icon: 'fa-solid fa-capsules',
        category: 'physical',
        description: 'Your neurons fire like a city grid at rush hour. The world sharpens. Time dilates. You are AWAKE.',
        boosts: ['reaction_speed', 'perception', 'logic', 'visual_calculus', 'volition'],
        debuffs: ['composure', 'empathy', 'inland_empire'],
        difficultyMod: -1,
        keywords: ['stimulant', 'speed', 'amphetamine', 'wired', 'stimulants', 'uppers', 'drugs', 'pills'],
        ancientVoice: null,
        intrusiveBoost: ['electrochemistry', 'reaction_speed']
    },
    nicotine_rush: {
        id: 'nicotine_rush',
        name: 'Nicotine Rush',
        simpleName: 'Smoking',
        icon: 'fa-solid fa-joint',
        category: 'physical',
        description: 'A small death, a small resurrection. The smoke fills the void where thoughts used to be.',
        boosts: ['composure', 'volition', 'conceptualization', 'logic'],
        debuffs: ['endurance'],
        difficultyMod: 0,
        keywords: ['cigarette', 'smoke', 'smoking', 'nicotine', 'tobacco'],
        ancientVoice: null,
        intrusiveBoost: ['electrochemistry', 'composure']
    },
    volumetric_shit_compressor: {
        id: 'volumetric_shit_compressor',
        name: 'Volumetric Shit Compressor',
        simpleName: 'Hungover',
        icon: 'fa-solid fa-biohazard',
        category: 'physical',
        description: 'The morning after. Your body processes the sins of yesterday through industrial-grade suffering.',
        boosts: ['pain_threshold', 'inland_empire', 'endurance'],
        debuffs: ['perception', 'reaction_speed', 'composure', 'authority'],
        difficultyMod: 2,
        keywords: ['hangover', 'hung over', 'headache', 'nauseous', 'morning after', 'vomit', 'puke', 'sick'],
        ancientVoice: null,
        intrusiveBoost: ['pain_threshold', 'electrochemistry']
    },
    finger_on_the_eject_button: {
        id: 'finger_on_the_eject_button',
        name: 'Finger on the Eject Button',
        simpleName: 'Wounded',
        icon: 'fa-solid fa-user-injured',
        category: 'physical',
        description: 'How wounded are you? Is it worth getting back up? Can you? The freedom of finality whispers.',
        boosts: ['pain_threshold', 'endurance', 'half_light', 'volition'],
        debuffs: ['composure', 'savoir_faire', 'hand_eye_coordination', 'authority'],
        difficultyMod: 2,
        keywords: ['hurt', 'wounded', 'injured', 'bleeding', 'pain', 'cut', 'bruise', 'broken'],
        ancientVoice: null, // Does NOT trigger ancient voices - only The Static does
        intrusiveBoost: ['pain_threshold', 'half_light', 'volition']
    },
    waste_land: {
        id: 'waste_land',
        name: 'Waste Land',
        simpleName: 'Exhausted',
        icon: 'fa-solid fa-bed-pulse',
        category: 'physical',
        description: 'The weight of existence presses down. You are a barren landscape. Rest is a distant memory.',
        boosts: ['volition', 'inland_empire', 'empathy'],
        debuffs: ['reaction_speed', 'perception', 'logic', 'physical_instrument'],
        difficultyMod: 2,
        keywords: ['tired', 'exhausted', 'sleepy', 'drowsy', 'fatigued', 'weary', 'drained'],
        ancientVoice: null,
        intrusiveBoost: ['inland_empire', 'endurance']
    },
    white_mourning: {
        id: 'white_mourning',
        name: 'White Mourning',
        simpleName: 'Dying',
        icon: 'fa-solid fa-skull-crossbones',
        category: 'physical',
        description: 'The final curtain approaches. Something is ending. The ancient parts of you stir in the dark.',
        boosts: ['pain_threshold', 'inland_empire', 'shivers', 'empathy'],
        debuffs: ['logic', 'rhetoric', 'authority', 'physical_instrument'],
        difficultyMod: 4,
        keywords: ['dying', 'death', 'fading', 'bleeding out', 'critical', 'end', 'final'],
        ancientVoice: null, // Does NOT trigger ancient voices - only The Static does
        intrusiveBoost: ['inland_empire', 'shivers']
    },

    // ═══════════════════════════════════════════════════════════════
    // MENTAL STATUS EFFECTS
    // ═══════════════════════════════════════════════════════════════
    the_bender: {
        id: 'the_bender',
        name: 'Last Call Forever',
        simpleName: 'Manic',
        icon: 'fa-solid fa-poo-storm',
        category: 'mental',
        description: 'The bender takes hold. You are electric and unstoppable and definitely making good decisions right now.',
        boosts: ['electrochemistry', 'reaction_speed', 'conceptualization', 'inland_empire', 'drama'],
        debuffs: ['composure', 'logic', 'volition', 'authority'],
        difficultyMod: 1,
        keywords: ['manic', 'hyper', 'racing', 'unstoppable', 'wired', 'frantic', 'bender', 'party'],
        ancientVoice: null, // Part of Spinal Cord combo
        intrusiveBoost: ['electrochemistry', 'conceptualization', 'drama']
    },
    the_static: {
        id: 'the_static',
        name: 'The Static',
        simpleName: 'Unconscious',
        icon: 'fa-solid fa-battery-empty',
        iconActive: 'fa-solid fa-battery-empty',
        iconInactive: 'fa-solid fa-battery-full',
        category: 'mental',
        description: 'Lost to the waking world. Blacked out, fainted, or fallen into deep unconsciousness. The ancient voices speak from the deep.',
        boosts: ['inland_empire', 'shivers', 'pain_threshold', 'conceptualization'],
        debuffs: ['perception', 'reaction_speed', 'empathy', 'logic', 'authority'],
        difficultyMod: 3,
        keywords: ['unconscious', 'blacked out', 'passed out', 'fainted', 'knocked out', 'asleep', 'coma', 'collapsed', 'out cold', 'falls unconscious', 'dozing', 'deep sleep', 'blacks out', 'eyes roll back', 'crumples'],
        ancientVoice: 'both', // Triggers BOTH Ancient Reptilian Brain + Limbic System
        intrusiveBoost: ['inland_empire', 'shivers', 'conceptualization']
    },
    homo_sexual_underground: {
        id: 'homo_sexual_underground',
        name: 'Homo-Sexual Underground',
        simpleName: 'Infatuated',
        icon: 'fa-solid fa-mars-and-venus-burst',
        category: 'mental',
        description: 'The obsessive spiral of desire. Who are you? Who do you want? Does it even matter anymore?',
        boosts: ['electrochemistry', 'suggestion', 'empathy', 'drama', 'inland_empire'],
        debuffs: ['logic', 'volition', 'composure', 'authority'],
        difficultyMod: 2,
        keywords: ['aroused', 'desire', 'attraction', 'lust', 'seduction', 'beautiful', 'sexuality', 'obsess', 'love', 'crush', 'infatuated'],
        ancientVoice: null, // Does NOT trigger ancient voices - only The Static does
        intrusiveBoost: ['electrochemistry', 'suggestion', 'inland_empire']
    },
    gutter_shuffle: {
        id: 'gutter_shuffle',
        name: 'Gutter Shuffle',
        simpleName: 'Lucky',
        icon: 'fa-solid fa-dice-d20',
        category: 'mental',
        description: 'Trust the gut. The streets taught you things no book ever could. Let instinct guide you.',
        boosts: ['shivers', 'perception', 'reaction_speed', 'savoir_faire', 'half_light'],
        debuffs: ['logic', 'encyclopedia', 'rhetoric'],
        difficultyMod: -1,
        keywords: ['luck', 'instinct', 'gut', 'street', 'shuffle', 'gamble', 'chance', 'lucky'],
        ancientVoice: null,
        intrusiveBoost: ['shivers', 'perception', 'half_light']
    },
    caustic_echo: {
        id: 'caustic_echo',
        name: 'Caustic Echo',
        simpleName: 'Terrified',
        icon: 'fa-solid fa-person-running',
        category: 'mental',
        description: 'Fear grips your ancient brain. Your body becomes paralyzed with the echo of trauma. Fight or flight. There is no think.',
        boosts: ['half_light', 'shivers', 'reaction_speed', 'perception'],
        debuffs: ['authority', 'composure', 'rhetoric', 'suggestion'],
        difficultyMod: 2,
        keywords: ['scared', 'afraid', 'terrified', 'fear', 'panic', 'horror', 'terror', 'dread'],
        ancientVoice: null,
        intrusiveBoost: ['half_light', 'shivers']
    },
    law_jaw: {
        id: 'law_jaw',
        name: 'Law-Jaw',
        simpleName: 'Enraged',
        icon: 'fa-solid fa-person-harassing',
        category: 'mental',
        description: 'I AM THE LAW. The fire in your blood demands compliance. Violence simmers beneath the skin.',
        boosts: ['authority', 'physical_instrument', 'half_light', 'endurance'],
        debuffs: ['empathy', 'composure', 'logic', 'suggestion'],
        difficultyMod: 2,
        keywords: ['angry', 'furious', 'rage', 'mad', 'pissed', 'infuriated', 'law', 'authority'],
        ancientVoice: null,
        intrusiveBoost: ['half_light', 'authority', 'physical_instrument']
    },
    the_expression: {
        id: 'the_expression',
        name: 'The Expression',
        simpleName: 'Grieving',
        icon: 'fa-solid fa-square-person-confined',
        category: 'mental',
        description: 'Grief made manifest. The face you make when the world breaks you. Everyone can see it.',
        boosts: ['empathy', 'inland_empire', 'shivers', 'volition', 'drama'],
        debuffs: ['authority', 'electrochemistry', 'savoir_faire', 'composure'],
        difficultyMod: 2,
        keywords: ['grief', 'loss', 'mourning', 'tears', 'sad', 'crying', 'sob', 'heartbreak', 'sorrow'],
        ancientVoice: null, // Does NOT trigger ancient voices - only The Static does
        intrusiveBoost: ['empathy', 'inland_empire', 'drama']
    },

    // ═══════════════════════════════════════════════════════════════
    // ARCHETYPES (The kind of person you choose to be)
    // ═══════════════════════════════════════════════════════════════
    doomsayer: {
        id: 'doomsayer',
        name: 'The Doomsayer',
        simpleName: 'The Doomsayer',
        icon: 'fa-solid fa-person-military-rifle',
        category: 'archetype',
        description: 'Warns of coming apocalypse, mass extinction, or hating the world.',
        boosts: ['half_light', 'authority', 'shivers', 'inland_empire', 'endurance'],
        debuffs: ['empathy', 'suggestion', 'savoir_faire'],
        difficultyMod: 0,
        keywords: ['apocalypse', 'end times', 'doom', 'final', 'extinction', 'hate world'],
        ancientVoice: null,
        intrusiveBoost: ['half_light', 'shivers', 'inland_empire'],
        exclusive: 'archetype',
        voiceStyle: 'grim, prophetic, speaks of endings and last stands, the world is dying'
    },
    apologist: {
        id: 'apologist',
        name: 'The Apologist',
        simpleName: 'The Apologist',
        icon: 'fa-solid fa-person-praying',
        category: 'archetype',
        description: 'Apologizes whenever possible, chooses self-deprecating dialogue.',
        boosts: ['empathy', 'suggestion', 'drama', 'volition'],
        debuffs: ['authority', 'physical_instrument', 'half_light'],
        difficultyMod: 0,
        keywords: ['sorry', 'apologize', 'forgive', 'humble', 'pathetic', 'self-deprecating'],
        ancientVoice: null,
        intrusiveBoost: ['empathy', 'drama', 'suggestion'],
        exclusive: 'archetype',
        voiceStyle: 'self-deprecating, apologetic, guilt-ridden but sincere, everything is my fault'
    },
    functionary: {
        id: 'functionary',
        name: 'The Functionary',
        simpleName: 'The Functionary',
        icon: 'fa-solid fa-person-chalkboard',
        category: 'archetype',
        description: 'Chooses boring, responsible dialogue. Follows the rules in morally grey circumstances.',
        boosts: ['logic', 'encyclopedia', 'composure', 'volition', 'perception'],
        debuffs: ['drama', 'inland_empire', 'electrochemistry', 'conceptualization'],
        difficultyMod: -1,
        keywords: ['boring', 'professional', 'responsible', 'proper', 'procedure', 'by the book'],
        ancientVoice: null,
        intrusiveBoost: ['logic', 'composure', 'volition'],
        exclusive: 'archetype',
        voiceStyle: 'dry, procedural, matter-of-fact, suppresses emotion, devastatingly competent'
    },
    paragon: {
        id: 'paragon',
        name: 'The Paragon',
        simpleName: 'The Paragon',
        icon: 'fa-solid fa-shield-halved',
        category: 'archetype',
        description: 'Chooses honourable dialogue options, like refusing to steal boots from a corpse.',
        boosts: ['authority', 'volition', 'composure', 'physical_instrument', 'endurance'],
        debuffs: ['electrochemistry', 'suggestion', 'savoir_faire', 'inland_empire'],
        difficultyMod: 0,
        keywords: ['honour', 'honor', 'noble', 'righteous', 'moral', 'refuse', 'integrity'],
        ancientVoice: null,
        intrusiveBoost: ['authority', 'volition', 'composure'],
        exclusive: 'archetype',
        voiceStyle: 'principled, dignified, refuses compromise, the right thing regardless of cost'
    },
    aesthete: {
        id: 'aesthete',
        name: 'The Aesthete',
        simpleName: 'The Aesthete',
        icon: 'fa-solid fa-palette',
        category: 'archetype',
        description: 'Chooses artist dialogue options, supports the creative spirit.',
        boosts: ['conceptualization', 'inland_empire', 'drama', 'visual_calculus', 'empathy'],
        debuffs: ['authority', 'physical_instrument', 'logic'],
        difficultyMod: 0,
        keywords: ['art', 'beauty', 'aesthetic', 'creative', 'vision', 'artistic', 'expression'],
        ancientVoice: null,
        intrusiveBoost: ['conceptualization', 'drama', 'inland_empire'],
        exclusive: 'archetype',
        voiceStyle: 'poetic, finds meaning in aesthetics, pretentious but genuine, everything is art'
    },
    drifter: {
        id: 'drifter',
        name: 'The Drifter',
        simpleName: 'The Drifter',
        icon: 'fa-solid fa-box-open',
        category: 'archetype',
        description: 'Chooses to live in a dumpster, patrols the margins.',
        boosts: ['shivers', 'inland_empire', 'empathy', 'endurance', 'perception'],
        debuffs: ['authority', 'composure', 'savoir_faire', 'suggestion'],
        difficultyMod: 1,
        keywords: ['hobo', 'vagrant', 'homeless', 'dumpster', 'outcast', 'forgotten', 'streets'],
        ancientVoice: null,
        intrusiveBoost: ['shivers', 'inland_empire', 'empathy'],
        exclusive: 'archetype',
        voiceStyle: 'rambling, street-wise, sees beauty in decay, trash panda wisdom, outsider perspective'
    },
    superstar: {
        id: 'superstar',
        name: 'The Superstar',
        simpleName: 'The Superstar',
        icon: 'fa-solid fa-star',
        category: 'archetype',
        description: 'You are the MAIN CHARACTER. You are a LEGEND. Absolutely insufferable and magnificent.',
        boosts: ['authority', 'savoir_faire', 'rhetoric', 'drama', 'electrochemistry'],
        debuffs: ['empathy', 'logic', 'composure'],
        difficultyMod: -1,
        keywords: ['superstar', 'legend', 'fame', 'celebrity', 'amazing', 'incredible', 'star'],
        ancientVoice: null,
        intrusiveBoost: ['authority', 'drama', 'savoir_faire'],
        exclusive: 'archetype',
        voiceStyle: 'grandiose, theatrical, self-aggrandizing, main-character energy, you are a GOD'
    },
    hardboiled: {
        id: 'hardboiled',
        name: 'The Hardboiled',
        simpleName: 'The Hardboiled',
        icon: 'fa-solid fa-user-secret',
        category: 'archetype',
        description: 'The world is a noir novel. Everyone has secrets. The rain falls on the guilty and innocent alike.',
        boosts: ['perception', 'logic', 'visual_calculus', 'rhetoric', 'drama'],
        debuffs: ['empathy', 'inland_empire', 'suggestion'],
        difficultyMod: 0,
        keywords: ['noir', 'detective', 'mystery', 'shadows', 'secrets', 'case', 'hardboiled'],
        ancientVoice: null,
        intrusiveBoost: ['perception', 'logic', 'drama'],
        exclusive: 'archetype',
        voiceStyle: 'hardboiled noir, cynical narration, rain-soaked metaphors, femme fatales and dirty secrets'
    },
    human_can_opener: {
        id: 'human_can_opener',
        name: 'Human Can-Opener',
        simpleName: 'Human Can-Opener',
        icon: 'fa-solid fa-key',
        category: 'archetype',
        description: 'People open up to you. They can\'t help it. Something about your presence makes them spill everything.',
        boosts: ['suggestion', 'empathy', 'rhetoric', 'drama', 'perception'],
        debuffs: ['authority', 'composure', 'half_light'],
        difficultyMod: -1,
        keywords: ['open', 'confess', 'trust', 'approachable', 'disarming', 'charming'],
        ancientVoice: null,
        intrusiveBoost: ['suggestion', 'empathy', 'rhetoric'],
        exclusive: 'archetype',
        voiceStyle: 'warm, inviting, notices what people need to hear, coaxing'
    },
    visionary: {
        id: 'visionary',
        name: 'The Visionary',
        simpleName: 'The Visionary',
        icon: 'fa-solid fa-lungs',
        category: 'archetype',
        description: 'You appear out of time. A messenger from the future of the species. People fall in love with you, head over heels. They can\'t help it.',
        boosts: ['rhetoric', 'suggestion', 'authority', 'composure', 'conceptualization', 'drama'],
        debuffs: ['inland_empire', 'half_light', 'shivers'],
        difficultyMod: -2,
        keywords: ['magnetic', 'beautiful', 'compelling', 'visionary', 'radiant', 'luminous', 'inevitable'],
        ancientVoice: null,
        intrusiveBoost: ['rhetoric', 'suggestion', 'authority'],
        exclusive: 'archetype',
        voiceStyle: 'absolute certainty, elegant, philosophical, speaks in inevitabilities, history bends around you'
    }
};

// ═══════════════════════════════════════════════════════════════
// ANCIENT VOICES - Primal consciousness beneath the 24 skills
// ═══════════════════════════════════════════════════════════════

/**
 * Ancient Voices represent the deepest layers of consciousness
 * They speak during extreme states - unconsciousness, crisis, ecstasy
 * These are older than the 24 skills and represent base-level awareness
 * 
 * TRIGGER RULES:
 * - The Static (the_static) → BOTH Ancient Reptilian Brain AND Limbic System
 * - Party Combo (any 2 of drunk/stimmed/manic) → Spinal Cord
 */
export const ANCIENT_VOICES = {
    ancient_reptilian_brain: {
        id: 'ancient_reptilian_brain',
        name: 'Ancient Reptilian Brain',
        signature: 'ANCIENT REPTILIAN BRAIN',
        icon: 'fa-solid fa-brain',
        color: '#4a5568', // Dark gray - ancient, primal
        category: 'ancient',
        description: 'The oldest part of you. Survival. Fear. Hunger. The cold logic of a predator.',
        // ONLY triggered by The Static - always speaks with Limbic System
        trigger: 'the_static',
        triggerCondition: 'static_only',
        triggerConditions: ['void', 'nothing', 'dark', 'cold', 'survive', 'death', 'end'], // Keywords for relevance
        personality: 'Cold, calculating, survival-focused. Speaks in primal imperatives. No emotion, only assessment of threat and resource. Ancient and patient.',
        voiceStyle: 'Terse. Imperative. Threat analysis. *Survive. Endure. The body continues.*',
        attribute: 'physique', // Loosely associated
        relevanceBonus: 0.3
    },
    limbic_system: {
        id: 'limbic_system',
        name: 'Limbic System',
        signature: 'LIMBIC SYSTEM',
        icon: 'fa-solid fa-heart-pulse',
        color: '#e53e3e', // Red - emotional, raw
        category: 'ancient',
        description: 'Your emotional core. Memory. Feeling. The things that make you human.',
        // ONLY triggered by The Static - always speaks with Ancient Reptilian Brain
        trigger: 'the_static',
        triggerCondition: 'static_only',
        triggerConditions: ['feel', 'memory', 'love', 'loss', 'remember', 'forget', 'emotion'], // Keywords for relevance
        personality: 'Raw emotion, memory fragments, overwhelming sensation. Speaks in feelings and half-remembered moments. The seat of love and loss.',
        voiceStyle: 'Fragmented. Emotional. Memory flashes. *You felt this before. In the dark. When she—*',
        attribute: 'psyche', // Loosely associated
        relevanceBonus: 0.3
    },
    spinal_cord: {
        id: 'spinal_cord',
        name: 'Spinal Cord',
        signature: 'SPINAL CORD',
        icon: 'fa-solid fa-bolt',
        color: '#d69e2e', // Gold - dance-floor energy
        category: 'ancient',
        description: 'Pure reaction. No thought, only motion. The party never stops.',
        // Triggered by any 2 of: drunk, stimmed, manic
        triggerCombo: ['liquid_courage', 'stimulants', 'the_bender'],
        triggerCondition: 'any_two', // Requires ANY 2 of the combo
        triggerConditions: ['dance', 'move', 'party', 'music', 'rhythm', 'groove', 'body'], // Keywords for relevance
        personality: 'Manic energy, dance-floor fever, unstoppable momentum. The body moves without the mind. PARTY. DANCE. MOVE.',
        voiceStyle: 'Exclamatory! Rhythmic! No thinking! *YES! MOVE! THE BEAT CONTINUES! DANCE!*',
        attribute: 'motorics', // Loosely associated
        relevanceBonus: 0.4
    }
};

// Helper to get archetype statuses (for mutual exclusivity)
export const ARCHETYPE_IDS = Object.entries(STATUS_EFFECTS)
    .filter(([_, status]) => status.category === 'archetype')
    .map(([id, _]) => id);

// Statuses that trigger BOTH ancient voices (Ancient Reptilian Brain + Limbic System)
// ONLY The Static triggers both - this is the sole gateway to the ancient consciousness
export const DUAL_ANCIENT_TRIGGERS = ['the_static'];

// Party states for Spinal Cord - needs ANY 2 of these
export const SPINAL_CORD_PARTY_STATES = ['liquid_courage', 'stimulants', 'the_bender'];

// Legacy alias (kept for backwards compatibility)
export const SPINAL_CORD_COMBO = SPINAL_CORD_PARTY_STATES;

// Helper to get display name based on active state
export function getStatusDisplayName(statusId, isActive = false) {
    const status = STATUS_EFFECTS[statusId];
    if (!status) return statusId;
    return isActive ? status.name : status.simpleName;
}

// Helper to get icon based on active state (for special cases like The Static)
export function getStatusIcon(statusId, isActive = false) {
    const status = STATUS_EFFECTS[statusId];
    if (!status) return 'fa-solid fa-question';
    
    // Special case: The Static has different icons for active/inactive
    if (status.iconActive && status.iconInactive) {
        return isActive ? status.iconActive : status.iconInactive;
    }
    
    return status.icon;
}

/**
 * Get which ancient voices should be active based on current status effects
 * 
 * TRIGGER RULES:
 * - The Static (the_static) → BOTH Ancient Reptilian Brain AND Limbic System
 * - Party Combo (any 2 of drunk/stimmed/manic) → Spinal Cord
 * 
 * @param {string[]} activeEffectIds - Array of active status effect IDs
 * @returns {Array} Array of active ancient voice objects
 */
export function getActiveAncientVoices(activeEffectIds = []) {
    const activeVoices = [];
    
    // The Static → ARB + Limbic (BOTH, always together)
    if (activeEffectIds.includes('the_static')) {
        activeVoices.push({ ...ANCIENT_VOICES.ancient_reptilian_brain });
        activeVoices.push({ ...ANCIENT_VOICES.limbic_system });
    }
    
    // Party combo → Spinal Cord (any 2 of drunk/stimmed/manic)
    const activePartyCount = SPINAL_CORD_PARTY_STATES.filter(state => 
        activeEffectIds.includes(state)
    ).length;
    
    if (activePartyCount >= 2) {
        activeVoices.push({ ...ANCIENT_VOICES.spinal_cord });
    }
    
    return activeVoices;
}
