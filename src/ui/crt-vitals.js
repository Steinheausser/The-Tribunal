/**
 * The Tribunal - CRT Vitals & Medical Form
 * Header CRT monitor display + Status tab medical form
 * Extracted from rebuild v0.3.0
 * UPDATED: Added ST context fallback for character name
 * 
 * v0.3.1 - Fixed vitalsChanged event dispatch (was nested in wrong block)
 */

import { getContext } from '../../../../../extensions.js';

// ═══════════════════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════════════════

let currentVitals = {
    health: 13,
    maxHealth: 13,
    morale: 13,
    maxMorale: 13,
    characterName: 'UNKNOWN'
};

let _lastGenreId = null;

// ═══════════════════════════════════════════════════════════════
// HELPER - Get character name from ST context
// ═══════════════════════════════════════════════════════════════

/**
 * Get character name, with fallback to ST context
 * @param {string} providedName - Name that was provided
 * @returns {string} Best available name
 */
function resolveCharacterName(providedName) {
    // If we have a good name, use it
    if (providedName && providedName !== 'UNKNOWN' && providedName !== '') {
        return providedName;
    }
    
    // Try to get from ST context - use name1 (persona/player) not name2 (AI character)
    try {
        const ctx = getContext();
        if (ctx?.name1 && ctx.name1 !== '') {
            return ctx.name1;
        }
    } catch (e) {
        console.warn('[Tribunal] Could not get context for persona name:', e);
    }
    
    return 'UNKNOWN';
}

// ═══════════════════════════════════════════════════════════════
// CRT VITALS DISPLAY (Header Monitor)
// ═══════════════════════════════════════════════════════════════

/**
 * Update CRT vitals display in the header
 * @param {number} health - Current health
 * @param {number} maxHealth - Max health
 * @param {number} morale - Current morale
 * @param {number} maxMorale - Max morale
 * @param {string} characterName - Character name to display
 */
export function updateCRTVitals(health, maxHealth, morale, maxMorale, characterName) {
    // Resolve character name with fallback
    const resolvedName = resolveCharacterName(characterName);
    
    // Store current values
    currentVitals = { health, maxHealth, morale, maxMorale, characterName: resolvedName };
    
    // Auto-update genre labels if they've changed
    try {
        const settings = window.TribunalState?.getSettings?.();
        const genreId = settings?.genreProfile || settings?.activeProfile;
        if (genreId && genreId !== _lastGenreId) {
            _lastGenreId = genreId;
            updateVitalsLabels(genreId);
        }
    } catch (e) { /* silent */ }
    
    // Update name
    const nameEl = document.getElementById('ie-crt-char-name');
    if (nameEl) {
        nameEl.textContent = resolvedName;
    }
    
    // Dispatch event for ledger awareness
    window.dispatchEvent(new CustomEvent('tribunal:vitalsChanged', { 
        detail: { health, maxHealth, morale, maxMorale } 
    }));
    
    // Calculate percentages
    const healthPercent = maxHealth > 0 ? (health / maxHealth) * 100 : 0;
    const moralePercent = maxMorale > 0 ? (morale / maxMorale) * 100 : 0;
    
    // Update health bar
    const healthFill = document.getElementById('ie-health-fill');
    const healthValue = document.getElementById('ie-health-value');
    const healthRow = document.getElementById('ie-crt-health-row');
    
    if (healthFill) healthFill.style.width = `${healthPercent}%`;
    if (healthValue) healthValue.textContent = health;
    
    // Update morale bar
    const moraleFill = document.getElementById('ie-morale-fill');
    const moraleValue = document.getElementById('ie-morale-value');
    const moraleRow = document.getElementById('ie-crt-morale-row');
    
    if (moraleFill) moraleFill.style.width = `${moralePercent}%`;
    if (moraleValue) moraleValue.textContent = morale;
    
    // Apply low/critical states
    const monitor = document.getElementById('ie-crt-vitals');
    
    // Health states
    if (healthRow) {
        healthRow.classList.remove('ie-vital-low', 'ie-vital-critical');
        if (healthPercent < 15) {
            healthRow.classList.add('ie-vital-critical');
        } else if (healthPercent < 30) {
            healthRow.classList.add('ie-vital-low');
        }
    }
    
    // Morale states
    if (moraleRow) {
        moraleRow.classList.remove('ie-vital-low', 'ie-vital-critical');
        if (moralePercent < 15) {
            moraleRow.classList.add('ie-vital-critical');
        } else if (moralePercent < 30) {
            moraleRow.classList.add('ie-vital-low');
        }
    }
    
    // Overall monitor state (affects EKG speed)
    if (monitor) {
        monitor.classList.remove('ie-vital-low', 'ie-vital-critical', 'ie-vital-dead');
        const lowestPercent = Math.min(healthPercent, moralePercent);
        if (health <= 0 || morale <= 0) {
            monitor.classList.add('ie-vital-dead');
        } else if (lowestPercent < 15) {
            monitor.classList.add('ie-vital-critical');
        } else if (lowestPercent < 30) {
            monitor.classList.add('ie-vital-low');
        }
    }
    
    // Also update Medical Form
    updateRCMFormVitals(health, maxHealth, morale, maxMorale);
    
    // Also update medical form patient name
    const rcmNameEl = document.getElementById('cf-patient-name');
    if (rcmNameEl) {
        rcmNameEl.textContent = resolvedName !== 'UNKNOWN' ? resolvedName : '______________';
        rcmNameEl.classList.toggle('cf-field-filled', resolvedName !== 'UNKNOWN');
    }
}

/**
 * Flash damage/heal effect on CRT
 * @param {'damage'|'heal'} type - Effect type
 */
export function flashCRTEffect(type) {
    const monitor = document.getElementById('ie-crt-vitals');
    if (!monitor) return;
    
    const className = type === 'damage' ? 'ie-crt-damage' : 'ie-crt-heal';
    monitor.classList.add(className);
    
    setTimeout(() => {
        monitor.classList.remove(className);
    }, 300);
}

/**
 * Set character name in CRT display
 * @param {string} name - Character name
 */
export function setCRTCharacterName(name) {
    // Resolve with fallback
    const resolvedName = resolveCharacterName(name);
    
    const nameEl = document.getElementById('ie-crt-char-name');
    if (nameEl) {
        nameEl.textContent = resolvedName;
    }
    currentVitals.characterName = resolvedName;
    
    // Also update medical form
    const rcmNameEl = document.getElementById('cf-patient-name');
    if (rcmNameEl) {
        rcmNameEl.textContent = resolvedName !== 'UNKNOWN' ? resolvedName : '______________';
        rcmNameEl.classList.toggle('cf-field-filled', resolvedName !== 'UNKNOWN');
    }
}

/**
 * Get current vitals state
 * @returns {object} Current vitals
 */
export function getCurrentVitals() {
    return { ...currentVitals };
}

// ═══════════════════════════════════════════════════════════════
// MEDICAL FORM (Status Tab)
// ═══════════════════════════════════════════════════════════════

/**
 * Update Medical Form vitals display
 * @param {number} health - Current health
 * @param {number} maxHealth - Max health  
 * @param {number} morale - Current morale
 * @param {number} maxMorale - Max morale
 */
export function updateRCMFormVitals(health, maxHealth, morale, maxMorale) {
    const healthPercent = maxHealth > 0 ? (health / maxHealth) * 100 : 0;
    const moralePercent = maxMorale > 0 ? (morale / maxMorale) * 100 : 0;
    
    // Update health
    const rcmHealthFill = document.getElementById('cf-health-fill');
    const rcmHealthValue = document.getElementById('cf-health-value');
    const rcmHealthRow = document.getElementById('cf-health-row');
    
    if (rcmHealthFill) rcmHealthFill.style.width = `${healthPercent}%`;
    if (rcmHealthValue) rcmHealthValue.textContent = `${health}/${maxHealth}`;
    
    if (rcmHealthRow) {
        rcmHealthRow.classList.remove('cf-vital-low', 'cf-vital-critical');
        if (healthPercent < 15) {
            rcmHealthRow.classList.add('cf-vital-critical');
        } else if (healthPercent < 30) {
            rcmHealthRow.classList.add('cf-vital-low');
        }
    }
    
    // Update morale
    const rcmMoraleFill = document.getElementById('cf-morale-fill');
    const rcmMoraleValue = document.getElementById('cf-morale-value');
    const rcmMoraleRow = document.getElementById('cf-morale-row');
    
    if (rcmMoraleFill) rcmMoraleFill.style.width = `${moralePercent}%`;
    if (rcmMoraleValue) rcmMoraleValue.textContent = `${morale}/${maxMorale}`;
    
    if (rcmMoraleRow) {
        rcmMoraleRow.classList.remove('cf-vital-low', 'cf-vital-critical');
        if (moralePercent < 15) {
            rcmMoraleRow.classList.add('cf-vital-critical');
        } else if (moralePercent < 30) {
            rcmMoraleRow.classList.add('cf-vital-low');
        }
    }
}

/**
 * Toggle a status effect checkbox on the medical form
 * @param {string} status - Status ID (e.g., 'drunk', 'manic')
 * @param {boolean} active - Whether the status is active
 */
export function setRCMStatus(status, active) {
    const checkbox = document.querySelector(`.cf-checkbox[data-status="${status}"]`);
    if (checkbox) {
        checkbox.classList.toggle('cf-checked', active);
        const label = checkbox.querySelector('.cf-checkbox-label');
        if (label) {
            const labelOff = checkbox.dataset.labelOff;
            const labelOn = checkbox.dataset.labelOn;
            label.textContent = active ? labelOn : labelOff;
        }
    }
}

/**
 * Toggle a archetype on the medical form
 * @param {string} archetype - Archetype ID (e.g., 'apologist', 'aesthete')
 * @param {boolean} active - Whether it's active
 */
export function setRCMArchetype(archetype, active) {
    const item = document.querySelector(`.cf-archetype-item[data-archetype="${archetype}"]`);
    if (item) {
        item.classList.toggle('cf-archetype-active', active);
        const box = item.querySelector('.cf-archetype-box');
        if (box) {
            box.textContent = active ? '☒' : '□';
        }
    }
}

/**
 * Add an ancient voice entry to the medical form
 * @param {string} name - Voice name
 * @param {string} icon - FontAwesome icon class (e.g., 'fa-ghost')
 * @param {string} triggers - Trigger description
 * @param {boolean} isCombo - Whether this is a combo voice
 */
export function addRCMAncientVoice(name, icon, triggers, isCombo = false) {
    const container = document.getElementById('cf-ancient-voices');
    if (!container) return;
    
    // Remove empty message if present
    const empty = container.querySelector('.cf-conditions-empty');
    if (empty) empty.remove();
    
    const entry = document.createElement('div');
    entry.className = 'cf-ancient-voice-entry' + (isCombo ? ' cf-ancient-combo' : '');
    entry.innerHTML = `
        <i class="fa-solid ${icon} cf-ancient-voice-icon"></i>
        <div class="cf-ancient-voice-details">
            <span class="cf-ancient-voice-name">${name}</span>
            <span class="cf-ancient-voice-triggers">${triggers}</span>
        </div>
    `;
    container.appendChild(entry);
}

/**
 * Add an active effect to the conditions display
 * @param {string} text - Effect text
 * @param {'boost'|'debuff'} type - Effect type
 */
export function addRCMActiveEffect(text, type) {
    const container = document.getElementById('cf-active-effects');
    if (!container) return;
    
    // Remove empty message if present
    const empty = container.querySelector('.cf-conditions-empty');
    if (empty) empty.remove();
    
    const effect = document.createElement('span');
    effect.className = `cf-effect-item cf-effect-${type}`;
    effect.textContent = text;
    container.appendChild(effect);
}

/**
 * Clear all ancient voices
 */
export function clearRCMAncientVoices() {
    const container = document.getElementById('cf-ancient-voices');
    if (container) {
        container.innerHTML = '<span class="cf-conditions-empty">(no anomalies detected)</span>';
    }
}

/**
 * Clear all active effects
 */
export function clearRCMActiveEffects() {
    const container = document.getElementById('cf-active-effects');
    if (container) {
        container.innerHTML = '<span class="cf-conditions-empty">(none reported)</span>';
    }
}

/**
 * Get all currently checked statuses
 * @returns {string[]} Array of checked status IDs
 */
export function getCheckedStatuses() {
    const checked = document.querySelectorAll('.cf-checkbox.cf-checked');
    return Array.from(checked).map(el => el.dataset.status);
}

/**
 * Get all currently active archetypes
 * @returns {string[]} Array of active archetype IDs
 */
export function getActiveArchetypes() {
    const active = document.querySelectorAll('.cf-archetype-item.cf-archetype-active');
    return Array.from(active).map(el => el.dataset.archetype);
}

// ═══════════════════════════════════════════════════════════════
// GENRE-AWARE VITAL LABELS
// ═══════════════════════════════════════════════════════════════

let _genreVitalsModule = null;

/**
 * Update CRT header icons and medical form labels to match the active genre.
 * Call on init and on profile/genre change.
 * @param {string} genreId - Active genre profile ID
 */
export async function updateVitalsLabels(genreId) {
    if (!_genreVitalsModule) {
        try {
            _genreVitalsModule = await import('../data/genre-vitals.js');
        } catch (e) {
            console.warn('[CRT] Genre vitals not available:', e.message);
            return;
        }
    }
    
    const config = _genreVitalsModule.getGenreVitals(genreId || 'generic');
    
    // CRT Monitor: swap theme color via CSS variables
    const monitor = document.getElementById('ie-crt-vitals');
    if (monitor && config.crtColor) {
        const hex = config.crtColor;
        // Parse hex to RGB for alpha variants
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        
        monitor.style.setProperty('--crt-amber', hex);
        monitor.style.setProperty('--crt-amber-dim', `rgba(${r}, ${g}, ${b}, 0.6)`);
        monitor.style.setProperty('--crt-amber-glow', `rgba(${r}, ${g}, ${b}, 0.4)`);
    }
    
    // CRT Header: swap icons
    const healthIcon = document.querySelector('#ie-crt-health-row .ie-crt-vital-label i');
    const moraleIcon = document.querySelector('#ie-crt-morale-row .ie-crt-vital-label i');
    
    if (healthIcon) {
        healthIcon.className = `fa-solid ${config.healthIcon}`;
    }
    if (moraleIcon) {
        moraleIcon.className = `fa-solid ${config.moraleIcon}`;
    }
    
    // Medical Form (Status tab): swap text labels
    const healthLabel = document.querySelector('#cf-health-row .cf-vital-label');
    const moraleLabel = document.querySelector('#cf-morale-row .cf-vital-label');
    
    if (healthLabel) healthLabel.textContent = `${config.healthLabel}:`;
    if (moraleLabel) moraleLabel.textContent = `${config.moraleLabel}:`;
    
    console.log('[CRT] Vitals labels updated for genre:', genreId,
        '→', config.healthLabel, '/', config.moraleLabel);
}

// Listen for genre changes (fired by profiles UI)
try {
    window.addEventListener('tribunal:genreChanged', (e) => {
        const genreId = e.detail?.profileId || e.detail?.id;
        if (genreId) updateVitalsLabels(genreId);
    });
} catch (e) { /* silent */ }

