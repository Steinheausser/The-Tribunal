/**
 * The Tribunal - Status Tab Template
 * Medical Evaluation Form
 * v0.3.1 - Added ID to badge number field
 */

export const STATUS_TAB_HTML = `
<div class="ie-tab-content status-page" data-tab-content="status">
    <div class="cf-medical-form">
        <!-- Coffee stain decoration -->
        <div class="cf-coffee-stain"></div>
        <div class="cf-fold-mark"></div>
        
        <!-- Header -->
        <div class="cf-form-header">
            <div class="cf-form-title">THE TRIBUNAL<br>MEDICAL EVALUATION FORM</div>
        </div>
        
        <!-- Patient Info -->
        <div class="cf-patient-info">
            <div class="cf-field">
                <span class="cf-field-label">PATIENT:</span>
                <span class="cf-field-value" id="cf-patient-name">______________</span>
            </div>
            <div class="cf-field">
                <span class="cf-field-label">BADGE #:</span>
                <span class="cf-field-value" id="cf-badge-number">______</span>
            </div>
        </div>
        
        <!-- Physical Status -->
        <div class="cf-section">
            <div class="cf-section-header">PHYSICAL STATUS</div>
            <div class="cf-section-content">
                <div class="cf-vital-row" id="cf-health-row">
                    <span class="cf-vital-label">HEALTH:</span>
                    <button class="cf-vital-btn cf-vital-minus" data-vital="health" data-delta="-1">−</button>
                    <div class="cf-vital-bar-container">
                        <span class="cf-vital-bar-bracket">[</span>
                        <div class="cf-vital-bar">
                            <div class="cf-vital-bar-fill" id="cf-health-fill" style="width: 100%"></div>
                        </div>
                        <span class="cf-vital-bar-bracket">]</span>
                    </div>
                    <button class="cf-vital-btn cf-vital-plus" data-vital="health" data-delta="1">+</button>
                    <span class="cf-vital-value" id="cf-health-value">13/13</span>
                </div>
                <div class="cf-vital-row" id="cf-morale-row">
                    <span class="cf-vital-label">MORALE:</span>
                    <button class="cf-vital-btn cf-vital-minus" data-vital="morale" data-delta="-1">−</button>
                    <div class="cf-vital-bar-container">
                        <span class="cf-vital-bar-bracket">[</span>
                        <div class="cf-vital-bar">
                            <div class="cf-vital-bar-fill" id="cf-morale-fill" style="width: 100%"></div>
                        </div>
                        <span class="cf-vital-bar-bracket">]</span>
                    </div>
                    <button class="cf-vital-btn cf-vital-plus" data-vital="morale" data-delta="1">+</button>
                    <span class="cf-vital-value" id="cf-morale-value">13/13</span>
                </div>
            </div>
        </div>
        
        <!-- Active Conditions / Effects -->
        <div class="cf-section">
            <div class="cf-section-header">ACTIVE CONDITIONS</div>
            <div class="cf-section-content" id="cf-conditions-container">
                <div class="cf-active-effects" id="cf-active-effects">
                    <span class="cf-conditions-empty">(none reported)</span>
                </div>
            </div>
        </div>
        
        <!-- Observed States (Status Effects) -->
        <div class="cf-section">
            <div class="cf-section-header">OBSERVED STATES (check all apply)</div>
            <div class="cf-section-content">
                <div class="cf-states-category">
                    <div class="cf-states-category-label">PHYSICAL:</div>
                    <div class="cf-states-grid" id="cf-physical-states">
                        <div class="cf-checkbox" data-status="drunk" data-label-off="Drunk" data-label-on="Liquid Courage">
                            <span class="cf-checkbox-box"></span>
                            <span class="cf-checkbox-label">Drunk</span>
                        </div>
                        <div class="cf-checkbox" data-status="stimmed" data-label-off="Stimmed" data-label-on="Chemical Clarity">
                            <span class="cf-checkbox-box"></span>
                            <span class="cf-checkbox-label">Stimmed</span>
                        </div>
                        <div class="cf-checkbox" data-status="smoking" data-label-off="Smoking" data-label-on="Nicotine Rush">
                            <span class="cf-checkbox-box"></span>
                            <span class="cf-checkbox-label">Smoking</span>
                        </div>
                        <div class="cf-checkbox" data-status="hungover" data-label-off="Hungover" data-label-on="Volumetric Shit Compressor">
                            <span class="cf-checkbox-box"></span>
                            <span class="cf-checkbox-label">Hungover</span>
                        </div>
                        <div class="cf-checkbox" data-status="wounded" data-label-off="Wounded" data-label-on="Finger on the Eject Button">
                            <span class="cf-checkbox-box"></span>
                            <span class="cf-checkbox-label">Wounded</span>
                        </div>
                        <div class="cf-checkbox" data-status="exhausted" data-label-off="Exhausted" data-label-on="Waste Land">
                            <span class="cf-checkbox-box"></span>
                            <span class="cf-checkbox-label">Exhausted</span>
                        </div>
                        <div class="cf-checkbox" data-status="dying" data-label-off="Dying" data-label-on="White Mourning">
                            <span class="cf-checkbox-box"></span>
                            <span class="cf-checkbox-label">Dying</span>
                        </div>
                    </div>
                </div>
                <div class="cf-states-category">
                    <div class="cf-states-category-label">MENTAL:</div>
                    <div class="cf-states-grid" id="cf-mental-states">
                        <div class="cf-checkbox" data-status="manic" data-label-off="Manic" data-label-on="Last Call Forever">
                            <span class="cf-checkbox-box"></span>
                            <span class="cf-checkbox-label">Manic</span>
                        </div>
                        <div class="cf-checkbox" data-status="unconscious" data-label-off="Unconscious" data-label-on="The Static">
                            <span class="cf-checkbox-box"></span>
                            <span class="cf-checkbox-label">Unconscious</span>
                        </div>
                        <div class="cf-checkbox" data-status="infatuated" data-label-off="Infatuated" data-label-on="Homo-Sexual Underground">
                            <span class="cf-checkbox-box"></span>
                            <span class="cf-checkbox-label">Infatuated</span>
                        </div>
                        <div class="cf-checkbox" data-status="lucky" data-label-off="Lucky" data-label-on="Gutter Shuffle">
                            <span class="cf-checkbox-box"></span>
                            <span class="cf-checkbox-label">Lucky</span>
                        </div>
                        <div class="cf-checkbox" data-status="terrified" data-label-off="Terrified" data-label-on="Caustic Echo">
                            <span class="cf-checkbox-box"></span>
                            <span class="cf-checkbox-label">Terrified</span>
                        </div>
                        <div class="cf-checkbox" data-status="enraged" data-label-off="Enraged" data-label-on="Law-Jaw">
                            <span class="cf-checkbox-box"></span>
                            <span class="cf-checkbox-label">Enraged</span>
                        </div>
                        <div class="cf-checkbox" data-status="grieving" data-label-off="Grieving" data-label-on="The Expression">
                            <span class="cf-checkbox-box"></span>
                            <span class="cf-checkbox-label">Grieving</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Archetypes -->
        <div class="cf-section">
            <div class="cf-section-header">OFFICER CLASSIFICATION (archetype)</div>
            <div class="cf-section-content">
                <div class="cf-archetype-grid" id="cf-archetypes">
                    <div class="cf-archetype-item" data-archetype="doomsayer" data-label-off="Nihilist" data-label-on="The Doomsayer">
                        <span class="cf-archetype-box">□</span>
                        <span class="cf-archetype-label">Nihilist</span>
                    </div>
                    <div class="cf-archetype-item" data-archetype="apologist" data-label-off="Apologetic" data-label-on="The Apologist">
                        <span class="cf-archetype-box">□</span>
                        <span class="cf-archetype-label">Apologetic</span>
                    </div>
                    <div class="cf-archetype-item" data-archetype="functionary" data-label-off="Professional" data-label-on="The Functionary">
                        <span class="cf-archetype-box">□</span>
                        <span class="cf-archetype-label">Professional</span>
                    </div>
                    <div class="cf-archetype-item" data-archetype="paragon" data-label-off="Honourable" data-label-on="The Paragon">
                        <span class="cf-archetype-box">□</span>
                        <span class="cf-archetype-label">Honourable</span>
                    </div>
                    <div class="cf-archetype-item" data-archetype="aesthete" data-label-off="Artistic" data-label-on="The Aesthete">
                        <span class="cf-archetype-box">□</span>
                        <span class="cf-archetype-label">Artistic</span>
                    </div>
                    <div class="cf-archetype-item" data-archetype="drifter" data-label-off="Vagrant" data-label-on="The Drifter">
                        <span class="cf-archetype-box">□</span>
                        <span class="cf-archetype-label">Vagrant</span>
                    </div>
                    <div class="cf-archetype-item" data-archetype="superstar" data-label-off="Showoff" data-label-on="The Superstar">
                        <span class="cf-archetype-box">□</span>
                        <span class="cf-archetype-label">Showoff</span>
                    </div>
                    <div class="cf-archetype-item" data-archetype="hardboiled" data-label-off="Detective" data-label-on="The Hardboiled">
                        <span class="cf-archetype-box">□</span>
                        <span class="cf-archetype-label">Detective</span>
                    </div>
                    <div class="cf-archetype-item" data-archetype="human-can-opener" data-label-off="Charming" data-label-on="Human Can-Opener">
                        <span class="cf-archetype-box">□</span>
                        <span class="cf-archetype-label">Charming</span>
                    </div>
                    <div class="cf-archetype-item" data-archetype="visionary" data-label-off="Innocent" data-label-on="The Visionary">
                        <span class="cf-archetype-box">□</span>
                        <span class="cf-archetype-label">Innocent</span>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Ancient Voices -->
        <div class="cf-section">
            <div class="cf-section-header">PSYCHOLOGICAL ANOMALIES (ancient voices)</div>
            <div class="cf-section-content">
                <div class="cf-ancient-voices" id="cf-ancient-voices">
                    <span class="cf-conditions-empty">(no anomalies detected)</span>
                </div>
            </div>
        </div>
        
        <!-- Footer -->
        <div class="cf-form-footer">
            <div class="cf-officer-field">
                <span class="cf-officer-label">EXAMINING OFFICER:</span>
                <span class="cf-signature">Dr. ________<span class="cf-signature-title">On-Call Physician</span></span>
            </div>
            <div class="cf-stamp">TRIBUNAL<br>MEDICAL<br>DIVISION</div>
        </div>
    </div>
</div>`;
