/**
 * The Tribunal - Status Handlers
 * Wires the Medical Form (Status tab) to state persistence
 * 
 * @version 1.0.3 - Renamed Dissociated→Unconscious, Tribunal-only label swapping
 */

import { 
    getVitals, 
    setHealth, 
    setMorale,
    setArchetype,
    addActiveEffect, 
    removeActiveEffect 
} from '../core/state.js';

import { getSkillName, getActiveProfile } from '../data/setting-profiles.js';

import { STATUS_EFFECTS } from '../data/statuses.js';

import { 
    updateCRTVitals,
    updateRCMFormVitals,
    setRCMStatus
} from './crt-vitals.js';

// ═══════════════════════════════════════════════════════════════
// ANCIENT VOICES DATA
// ═══════════════════════════════════════════════════════════════

/**
 * Ancient Voices - Primal psychological constructs that speak during extreme states
 * These are older than the 24 skills - they represent base-level consciousness
 * 
 * TRIGGER RULES:
 * - The Static (the_static) → BOTH Ancient Reptilian Brain AND Limbic System
 * - Party Combo (any 2 of drunk/stimmed/manic) → Spinal Cord
 */
const ANCIENT_VOICES = {
    ancient_reptilian_brain: {
        id: 'ancient_reptilian_brain',
        name: 'Ancient Reptilian Brain',
        icon: 'fa-solid fa-brain',
        description: 'The oldest part of you. Survival. Fear. Hunger. The cold logic of a predator.',
        // ONLY triggered by The Static - always speaks with Limbic System
        trigger: 'the_static',
        triggerCondition: 'static_only',
        personality: 'Cold, calculating, survival-focused. Speaks in primal imperatives.'
    },
    limbic_system: {
        id: 'limbic_system',
        name: 'Limbic System',
        icon: 'fa-solid fa-heart-pulse',
        description: 'Your emotional core. Memory. Feeling. The things that make you human.',
        // ONLY triggered by The Static - always speaks with Ancient Reptilian Brain
        trigger: 'the_static',
        triggerCondition: 'static_only',
        personality: 'Raw emotion, memory fragments, overwhelming sensation. Speaks in feelings.'
    },
    spinal_cord: {
        id: 'spinal_cord',
        name: 'Spinal Cord',
        icon: 'fa-solid fa-bolt',
        description: 'Pure reaction. No thought, only motion. The party never stops.',
        // Triggered by any 2 of: drunk, stimmed, manic
        triggerCombo: ['liquid_courage', 'stimulants', 'the_bender'],
        triggerCondition: 'any_two', // Needs ANY 2 of the combo
        personality: 'Manic energy, dance-floor fever, unstoppable momentum. PARTY.'
    }
};

/**
 * The Static status ID - the ONLY trigger for ARB and Limbic
 */
const STATIC_TRIGGER = 'the_static';

/**
 * Party states for Spinal Cord - needs any 2
 */
const PARTY_STATES = ['liquid_courage', 'stimulants', 'the_bender'];
const SPINAL_CORD_MIN_PARTY_STATES = 2;

/**
 * Track previously active ancient voices to detect activation changes
 * Used to prevent toast spam - only show toast when voice NEWLY activates
 */
let previouslyActiveAncientVoiceIds = new Set();

// ═══════════════════════════════════════════════════════════════
// STATUS ID MAPPING
// ═══════════════════════════════════════════════════════════════

/**
 * Map from simple UI status names to full full status IDs
 * UI uses: data-status="drunk"
 * State uses: 'liquid_courage'
 */
const STATUS_UI_TO_ID = {
    // Physical
    'drunk': 'liquid_courage',
    'stimmed': 'stimulants',
    'smoking': 'nicotine_rush',
    'hungover': 'volumetric_shit_compressor',
    'wounded': 'finger_on_the_eject_button',
    'exhausted': 'waste_land',
    'dying': 'white_mourning',
    // Mental
    'manic': 'the_bender',
    'unconscious': 'the_static',
    'infatuated': 'homo_sexual_underground',
    'lucky': 'gutter_shuffle',
    'terrified': 'caustic_echo',
    'enraged': 'law_jaw',
    'grieving': 'the_expression'
};

/**
 * Reverse mapping: full ID to UI name
 */
const STATUS_ID_TO_UI = Object.fromEntries(
    Object.entries(STATUS_UI_TO_ID).map(([ui, id]) => [id, ui])
);

/**
 * Map from UI archetype names to full IDs
 */
const ARCHETYPE_UI_TO_ID = {
    'doomsayer': 'doomsayer',
    'apologist': 'apologist',
    'functionary': 'functionary',
    'paragon': 'paragon',
    'aesthete': 'aesthete',
    'drifter': 'drifter',
    'superstar': 'superstar',
    'hardboiled': 'hardboiled',
    'human-can-opener': 'human_can_opener',
    'visionary': 'visionary'
};

const ARCHETYPE_ID_TO_UI = Object.fromEntries(
    Object.entries(ARCHETYPE_UI_TO_ID).map(([ui, id]) => [id, ui])
);

// ═══════════════════════════════════════════════════════════════
// ARCHETYPE DISPLAY NAME MAP (for profile card sync)
// ═══════════════════════════════════════════════════════════════

const ARCHETYPE_DISPLAY_NAMES = {
    'doomsayer': 'The Doomsayer',
    'apologist': 'The Apologist',
    'functionary': 'The Functionary',
    'paragon': 'The Paragon',
    'aesthete': 'The Aesthete',
    'drifter': 'The Drifter',
    'superstar': 'The Superstar',
    'hardboiled': 'The Hardboiled',
    'human_can_opener': 'Human Can-Opener',
    'visionary': 'The Visionary'
};

// ═══════════════════════════════════════════════════════════════
// GENRE-AWARE LABEL HELPERS
// ═══════════════════════════════════════════════════════════════

/**
 * Check if the active genre profile is The Tribunal
 * flavor names (Révachol Courage, The Static, etc.) only show on Tribunal theme
 */
function isTribunalTheme() {
    try {
        const profile = getActiveProfile();
        return profile?.id === 'tribunal';
    } catch {
        return false;
    }
}

/**
 * Get the appropriate label for a status checkbox
 * Tribunal theme: shows flavor name (data-label-on) when active
 * Other themes: always shows generic name (data-label-off)
 */
function getStatusLabel(element, isActive) {
    if (isActive && isTribunalTheme()) {
        return element.dataset.labelOn || element.dataset.labelOff;
    }
    return element.dataset.labelOff;
}

/**
 * Get the appropriate label for a archetype item
 * Tribunal theme: shows flavor name (data-label-on) when active
 * Other themes: always shows generic name (data-label-off)
 */
function getArchetypeLabel(element, isActive) {
    if (isActive && isTribunalTheme()) {
        return element.dataset.labelOn || element.dataset.archetype;
    }
    return element.dataset.labelOff || element.dataset.archetype;
}

// ═══════════════════════════════════════════════════════════════
// CHAT SWITCH HANDLING (FIX)
// ═══════════════════════════════════════════════════════════════

/**
 * Reset module-level state when switching chats
 * Prevents stale data from bleeding between chats
 */
export function resetStatusState() {
    previouslyActiveAncientVoiceIds = new Set();
    console.log('[Tribunal] Status state reset for new chat');
}

/**
 * Full handler for chat switch - call this from CHAT_CHANGED
 * Resets state, refreshes UI, and re-initializes tracking
 */
export function onChatChanged() {
    // 1. Reset module-level state
    resetStatusState();
    
    // 2. Refresh UI from new chat's state
    refreshStatusFromState();
    
    // 3. Re-initialize ancient voice tracking from new state
    const currentVoices = getActiveAncientVoices();
    previouslyActiveAncientVoiceIds = new Set(currentVoices.map(v => v.id));
    
    console.log('[Tribunal] Status handlers refreshed for chat switch');
}

// ═══════════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════════

/**
 * Initialize status tab handlers - call after DOM is ready
 */
export function initStatus() {
    // Load current state into UI
    refreshStatusFromState();
    
    // Initialize the ancient voice tracking from current state
    const currentVoices = getActiveAncientVoices();
    previouslyActiveAncientVoiceIds = new Set(currentVoices.map(v => v.id));
    
    // Bind checkbox handlers
    bindStatusCheckboxes();
    bindArchetypeSelection();
    bindVitalsControls();
    
    console.log('[Tribunal] Status handlers initialized');
}

/**
 * Refresh all status UI from current state
 */
export function refreshStatusFromState() {
    const vitals = getVitals();
    
    // Update vitals display
    updateCRTVitals(
        vitals.health, 
        vitals.maxHealth, 
        vitals.morale, 
        vitals.maxMorale, 
        '' // Name comes from persona, handled elsewhere
    );
    
    // Update medical form vitals
    updateRCMFormVitals(vitals.health, vitals.maxHealth, vitals.morale, vitals.maxMorale);
    
    // Update status checkboxes
    const activeEffects = vitals.activeEffects || [];
    
    // Reset all checkboxes first
    document.querySelectorAll('.cf-checkbox').forEach(checkbox => {
        const uiStatus = checkbox.dataset.status;
        const statusId = STATUS_UI_TO_ID[uiStatus];
        // activeEffects contains objects with .id property
        const isActive = statusId && activeEffects.some(e => e.id === statusId);
        
        checkbox.classList.toggle('cf-checked', isActive);
        const label = checkbox.querySelector('.cf-checkbox-label');
        if (label) {
            label.textContent = getStatusLabel(checkbox, isActive);
        }
    });
    
    // Update archetype selection
    const activeArchetype = vitals.archetype;
    document.querySelectorAll('.cf-archetype-item').forEach(item => {
        const uiArchetype = item.dataset.archetype;
        const copytypeId = ARCHETYPE_UI_TO_ID[uiArchetype];
        const isActive = copytypeId && copytypeId === activeArchetype;
        
        item.classList.toggle('cf-archetype-active', isActive);
        const box = item.querySelector('.cf-archetype-box');
        if (box) {
            box.textContent = isActive ? '☒' : '□';
        }
        // Swap label to flavor name when active, generic when inactive
        const label = item.querySelector('.cf-archetype-label');
        if (label) {
            label.textContent = getArchetypeLabel(item, isActive);
        }
    });
    
    // Update Active Conditions display
    updateActiveConditionsDisplay();
    
    // Update Ancient Voices display
    updateAncientVoicesDisplay();
}

/**
 * Update the Active Conditions section to show aggregated skill modifiers
 */
function updateActiveConditionsDisplay() {
    const container = document.getElementById('cf-active-effects');
    if (!container) return;
    
    const vitals = getVitals();
    const activeEffects = vitals.activeEffects || [];
    const archetype = vitals.archetype;
    
    // Aggregate all boosts and debuffs
    const boosts = {};  // skillId -> total bonus
    const debuffs = {}; // skillId -> total penalty
    
    // Process status effects
    for (const effect of activeEffects) {
        const statusData = STATUS_EFFECTS[effect.id];
        if (!statusData) continue;
        
        // Add boosts
        if (statusData.boosts) {
            for (const skill of statusData.boosts) {
                boosts[skill] = (boosts[skill] || 0) + 1;
            }
        }
        
        // Add debuffs
        if (statusData.debuffs) {
            for (const skill of statusData.debuffs) {
                debuffs[skill] = (debuffs[skill] || 0) + 1;
            }
        }
    }
    
    // Process archetype
    if (archetype && STATUS_EFFECTS[archetype]) {
        const copoData = STATUS_EFFECTS[archetype];
        if (copoData.boosts) {
            for (const skill of copoData.boosts) {
                boosts[skill] = (boosts[skill] || 0) + 1;
            }
        }
        if (copoData.debuffs) {
            for (const skill of copoData.debuffs) {
                debuffs[skill] = (debuffs[skill] || 0) + 1;
            }
        }
    }
    
    // Build display HTML
    const lines = [];
    
    // Format skill name for display (e.g., 'physical_instrument' -> 'PHYSICAL INSTRUMENT')
    const formatSkill = (id) => getSkillName(id, id.replace(/_/g, ' ')).toUpperCase();
    
    // Add boosts (green/positive)
    for (const [skill, amount] of Object.entries(boosts)) {
        lines.push(`<span class="cf-buff">+${amount} ${formatSkill(skill)}</span>`);
    }
    
    // Add debuffs (red/negative)
    for (const [skill, amount] of Object.entries(debuffs)) {
        lines.push(`<span class="cf-debuff">-${amount} ${formatSkill(skill)}</span>`);
    }
    
    // Update display
    if (lines.length === 0) {
        container.innerHTML = '<span class="cf-conditions-empty">(none reported)</span>';
    } else {
        container.innerHTML = lines.join(' ');
    }
}

// ═══════════════════════════════════════════════════════════════
// ANCIENT VOICES DETECTION & DISPLAY
// ═══════════════════════════════════════════════════════════════

/**
 * Get currently active ancient voices based on status effects
 * 
 * TRIGGER RULES:
 * - The Static (the_static) → BOTH Ancient Reptilian Brain AND Limbic System
 * - Party Combo (any 2 of drunk/stimmed/manic) → Spinal Cord
 * 
 * @returns {Array} Array of active ancient voice objects
 */
export function getActiveAncientVoices() {
    const vitals = getVitals();
    const activeEffects = vitals.activeEffects || [];
    const activeEffectIds = activeEffects.map(e => 
        typeof e === 'string' ? e : e.id
    ).filter(Boolean);
    
    const activeVoices = [];
    
    // ═══════════════════════════════════════════════════════════
    // THE STATIC → Ancient Reptilian Brain + Limbic System (BOTH)
    // This is the ONLY way these two voices can speak
    // ═══════════════════════════════════════════════════════════
    if (activeEffectIds.includes(STATIC_TRIGGER)) {
        activeVoices.push({ 
            ...ANCIENT_VOICES.ancient_reptilian_brain, 
            triggerType: 'pale',
            activatedBy: 'the_static'
        });
        activeVoices.push({ 
            ...ANCIENT_VOICES.limbic_system, 
            triggerType: 'pale',
            activatedBy: 'the_static'
        });
    }
    
    // ═══════════════════════════════════════════════════════════
    // PARTY COMBO → Spinal Cord
    // Requires any 2 of: drunk, stimmed, manic
    // ═══════════════════════════════════════════════════════════
    const activePartyStates = PARTY_STATES.filter(state => 
        activeEffectIds.includes(state)
    );
    
    if (activePartyStates.length >= SPINAL_CORD_MIN_PARTY_STATES) {
        // Get the display names for the trigger tooltip
        const triggerNames = activePartyStates.map(id => 
            STATUS_EFFECTS[id]?.simpleName || id
        ).join(' + ');
        
        activeVoices.push({ 
            ...ANCIENT_VOICES.spinal_cord, 
            triggerType: 'party_combo',
            activatedBy: triggerNames
        });
    }
    
    return activeVoices;
}

/**
 * Update the Psychological Anomalies (ancient voices) section in the UI
 */
function updateAncientVoicesDisplay() {
    const container = document.getElementById('cf-ancient-voices');
    if (!container) {
        // Try alternate ID
        const altContainer = document.querySelector('.cf-ancient-voices-list');
        if (!altContainer) {
            console.log('[Tribunal] Ancient voices container not found');
            return;
        }
        updateAncientVoicesContainer(altContainer);
        return;
    }
    
    updateAncientVoicesContainer(container);
}

/**
 * Update a specific ancient voices container element
 */
function updateAncientVoicesContainer(container) {
    const activeVoices = getActiveAncientVoices();
    
    if (activeVoices.length === 0) {
        container.innerHTML = '<span class="cf-anomalies-empty"><em>(no anomalies detected)</em></span>';
        return;
    }
    
    // Build display HTML for each active voice
    const voiceElements = activeVoices.map(voice => {
        const triggerInfo = voice.activatedBy 
            ? STATUS_EFFECTS[voice.activatedBy]?.name || voice.activatedBy
            : voice.triggerCombo?.map(id => STATUS_EFFECTS[id]?.simpleName || id).join(' + ');
        
        return `
            <div class="cf-ancient-voice ${voice.id}">
                <div class="ancient-voice-header">
                    <i class="${voice.icon}"></i>
                    <span class="ancient-voice-name">${getSkillName(voice.id, voice.name)}</span>
                </div>
                <div class="ancient-voice-trigger">
                    <small>triggered by: ${triggerInfo}</small>
                </div>
            </div>
        `;
    }).join('');
    
    container.innerHTML = voiceElements;
}

/**
 * Check for NEWLY activated ancient voices and show toast
 * Only shows toast when a voice transitions from inactive to active
 */
function checkAncientVoiceActivation() {
    const currentVoices = getActiveAncientVoices();
    const currentVoiceIds = new Set(currentVoices.map(v => v.id));
    
    // Find voices that are NOW active but WEREN'T before
    const newlyActivated = currentVoices.filter(v => 
        !previouslyActiveAncientVoiceIds.has(v.id)
    );
    
    // Update tracking for next check
    previouslyActiveAncientVoiceIds = currentVoiceIds;
    
    // Show toasts only for newly activated voices
    if (newlyActivated.length > 0 && typeof toastr !== 'undefined') {
        // Check for The Static / Unconscious trigger (ARB + Limbic together)
        const paleVoice = newlyActivated.find(v => v.triggerType === 'pale');
        if (paleVoice) {
            const isDE = isTribunalTheme();
            const paleTitle = isDE ? 'The Static' : 'Unconscious';
            const paleMsg = isDE ? '🧠 ANCIENT VOICES STIR - Reality dissolves...' : '🧠 ANCIENT VOICES STIR - The deep speaks...';
            toastr.warning(paleMsg, paleTitle, { timeOut: 3000 });
        }
        
        // Check for Spinal Cord (party combo)
        const spinalVoice = newlyActivated.find(v => v.id === 'spinal_cord');
        if (spinalVoice) {
            const spinalName = getSkillName('spinal_cord', 'Spinal Cord');
            toastr.warning(`⚡ ${spinalName.toUpperCase()} AWAKENS`, 'ANCIENT VOICE', { timeOut: 3000 });
        }
    }
}

// ═══════════════════════════════════════════════════════════════
// STATUS CHECKBOX BINDINGS
// ═══════════════════════════════════════════════════════════════

/**
 * Bind status effect checkboxes (drunk, manic, etc.)
 */
function bindStatusCheckboxes() {
    document.querySelectorAll('.cf-checkbox').forEach(checkbox => {
        // Remove any existing listener by cloning
        const newCheckbox = checkbox.cloneNode(true);
        checkbox.parentNode.replaceChild(newCheckbox, checkbox);
        
        newCheckbox.addEventListener('click', () => {
            const uiStatus = newCheckbox.dataset.status;
            const statusId = STATUS_UI_TO_ID[uiStatus];
            
            if (!statusId) {
                console.warn(`[Tribunal] Unknown status: ${uiStatus}`);
                return;
            }
            
            const isCurrentlyChecked = newCheckbox.classList.contains('cf-checked');
            
            if (isCurrentlyChecked) {
                // Remove effect
                removeActiveEffect(statusId);
                newCheckbox.classList.remove('cf-checked');
                const label = newCheckbox.querySelector('.cf-checkbox-label');
                if (label) label.textContent = getStatusLabel(newCheckbox, false);
                console.log(`[Tribunal] Removed status: ${statusId}`);
            } else {
                // Add effect - pass object with id, name, type
                const statusData = STATUS_EFFECTS[statusId];
                addActiveEffect({
                    id: statusId,
                    name: statusData?.name || statusId,
                    simpleName: statusData?.simpleName || statusId,
                    type: 'status'
                });
                newCheckbox.classList.add('cf-checked');
                const label = newCheckbox.querySelector('.cf-checkbox-label');
                if (label) label.textContent = getStatusLabel(newCheckbox, true);
                console.log(`[Tribunal] Added status: ${statusId}`);
            }
            
            // Update Active Conditions display
            updateActiveConditionsDisplay();
            
            // Update Ancient Voices display
            updateAncientVoicesDisplay();
            
            // Check for ancient voice activation (smart toast - only on NEW activation)
            checkAncientVoiceActivation();
        });
    });
}

// ═══════════════════════════════════════════════════════════════
// ARCHETYPE SELECTION BINDINGS
// ═══════════════════════════════════════════════════════════════

/**
 * Bind archetype selection (mutually exclusive)
 */
function bindArchetypeSelection() {
    document.querySelectorAll('.cf-archetype-item').forEach(item => {
        // Remove any existing listener by cloning
        const newItem = item.cloneNode(true);
        item.parentNode.replaceChild(newItem, item);
        
        newItem.addEventListener('click', () => {
            const uiArchetype = newItem.dataset.archetype;
            const copytypeId = ARCHETYPE_UI_TO_ID[uiArchetype];
            
            if (!copytypeId) {
                console.warn(`[Tribunal] Unknown archetype: ${uiArchetype}`);
                return;
            }
            
            const isCurrentlyActive = newItem.classList.contains('cf-archetype-active');
            
            if (isCurrentlyActive) {
                // Deselect - clear archetype
                setArchetype(null);
                newItem.classList.remove('cf-archetype-active');
                const box = newItem.querySelector('.cf-archetype-box');
                if (box) box.textContent = '□';
                // Reset label to generic name
                const label = newItem.querySelector('.cf-archetype-label');
                if (label) label.textContent = getArchetypeLabel(newItem, false);
                console.log(`[Tribunal] Cleared archetype`);
            } else {
                // Select this archetype - clear others first
                document.querySelectorAll('.cf-archetype-item').forEach(other => {
                    other.classList.remove('cf-archetype-active');
                    const otherBox = other.querySelector('.cf-archetype-box');
                    if (otherBox) otherBox.textContent = '□';
                    // Reset other labels to generic names
                    const otherLabel = other.querySelector('.cf-archetype-label');
                    if (otherLabel) otherLabel.textContent = getArchetypeLabel(other, false);
                });
                
                // Set new archetype
                setArchetype(copytypeId);
                newItem.classList.add('cf-archetype-active');
                const box = newItem.querySelector('.cf-archetype-box');
                if (box) box.textContent = '☒';
                // Swap label to flavor name (only on Tribunal theme)
                const label = newItem.querySelector('.cf-archetype-label');
                if (label) label.textContent = getArchetypeLabel(newItem, true);
                console.log(`[Tribunal] Set archetype: ${copytypeId}`);
            }
            
            // Update Active Conditions display
            updateActiveConditionsDisplay();
            
            // Update profile card archetype display
            updateProfileArchetype(copytypeId, isCurrentlyActive);
        });
    });
}

/**
 * Update the profile card's archetype display when changed in status tab
 */
function updateProfileArchetype(copytypeId, wasCleared) {
    const copytypeEl = document.getElementById('tribunal-archetype');
    if (!copytypeEl) return;
    
    if (wasCleared || !copytypeId) {
        copytypeEl.textContent = 'Unknown';
    } else {
        // Get display name from lookup or STATUS_EFFECTS
        const displayName = ARCHETYPE_DISPLAY_NAMES[copytypeId] 
            || STATUS_EFFECTS[copytypeId]?.name 
            || formatArchetypeId(copytypeId);
        copytypeEl.textContent = displayName;
    }
}

/**
 * Format a archetype ID for display (fallback)
 * e.g., 'human_can_opener' -> 'Human Can-Opener'
 */
function formatArchetypeId(id) {
    if (!id) return 'Unknown';
    return id
        .split('_')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
        .replace('Can Opener', 'Can-Opener');
}

// ═══════════════════════════════════════════════════════════════
// WINDOW EXPOSURE & EVENT LISTENERS
// ═══════════════════════════════════════════════════════════════

// Expose for other modules (timed-effects-display, etc.)
window.TribunalStatus = {
    refreshStatusFromState,
    updateActiveConditionsDisplay,
    setStatusByUIName,
    isStatusActive,
    getActiveStatuses,
    resetStatusState,      // NEW: For chat switching
    onChatChanged          // NEW: For chat switching
};

// Listen for refresh requests from other modules
window.addEventListener('tribunal:statusRefreshNeeded', () => {
    refreshStatusFromState();
});

// Also refresh when effects change
window.addEventListener('tribunal:effectApplied', () => {
    updateActiveConditionsDisplay();
});

window.addEventListener('tribunal:effectRemoved', () => {
    updateActiveConditionsDisplay();
});

// ═══════════════════════════════════════════════════════════════
// VITALS CONTROLS - Manual +/- buttons
// ═══════════════════════════════════════════════════════════════

/**
 * Bind vitals adjustment controls (+/- buttons)
 */
function bindVitalsControls() {
    document.querySelectorAll('.cf-vital-btn').forEach(btn => {
        // Remove existing listener by cloning
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        
        newBtn.addEventListener('click', () => {
            const vital = newBtn.dataset.vital; // 'health' or 'morale'
            const delta = parseInt(newBtn.dataset.delta, 10); // 1 or -1
            
            const vitals = getVitals();
            
            if (vital === 'health') {
                const newValue = Math.max(0, Math.min(vitals.maxHealth, vitals.health + delta));
                setHealth(newValue);
            } else if (vital === 'morale') {
                const newValue = Math.max(0, Math.min(vitals.maxMorale, vitals.morale + delta));
                setMorale(newValue);
            }
            
            // Refresh display
            refreshStatusFromState();
            
            // Also update CRT header
            const updatedVitals = getVitals();
            updateCRTVitals(
                updatedVitals.health,
                updatedVitals.maxHealth,
                updatedVitals.morale,
                updatedVitals.maxMorale,
                '' // Name handled elsewhere
            );
            
            console.log(`[Tribunal] ${vital} ${delta > 0 ? '+' : ''}${delta} → ${vital === 'health' ? updatedVitals.health : updatedVitals.morale}`);
        });
    });
}

// ═══════════════════════════════════════════════════════════════
// EXTERNAL API
// ═══════════════════════════════════════════════════════════════

/**
 * Check if a status effect is currently active
 * @param {string} statusId - The full full status ID (e.g., 'liquid_courage')
 * @returns {boolean}
 */
export function isStatusActive(statusId) {
    const vitals = getVitals();
    // activeEffects contains objects with .id property
    return vitals.activeEffects?.some(e => e.id === statusId) ?? false;
}

/**
 * Get all currently active status effect IDs
 * @returns {string[]} Array of status IDs
 */
export function getActiveStatuses() {
    const vitals = getVitals();
    // Extract IDs from effect objects
    return (vitals.activeEffects || []).map(e => e.id);
}

/**
 * Get current archetype
 * @returns {string|null}
 */
export function getCurrentArchetype() {
    const vitals = getVitals();
    return vitals.archetype;
}

/**
 * Programmatically toggle a status by UI name
 * @param {string} uiStatus - Simple name like 'drunk', 'manic'
 * @param {boolean} active - Whether to activate or deactivate
 */
export function setStatusByUIName(uiStatus, active) {
    const statusId = STATUS_UI_TO_ID[uiStatus];
    if (!statusId) {
        console.warn(`[Tribunal] Unknown UI status: ${uiStatus}`);
        return;
    }
    
    if (active) {
        const statusData = STATUS_EFFECTS[statusId];
        addActiveEffect({
            id: statusId,
            name: statusData?.name || statusId,
            simpleName: statusData?.simpleName || statusId,
            type: 'status'
        });
    } else {
        removeActiveEffect(statusId);
    }
    
    // Update UI
    setRCMStatus(uiStatus, active);
    
    // Update ancient voices
    updateAncientVoicesDisplay();
    
    // Check for ancient voice activation (smart toast)
    checkAncientVoiceActivation();
}

/**
 * Get ancient voices data (for voice generation system)
 * @returns {Object} The ANCIENT_VOICES definitions
 */
export function getAncientVoicesData() {
    return ANCIENT_VOICES;
}
