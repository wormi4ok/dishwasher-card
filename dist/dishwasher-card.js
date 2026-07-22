/**
 * Dishwasher Card
 * A custom Lovelace card for Home Assistant
 * Full dishwasher control with status, progress, program selection and buttons
 *
 * Version: 1.1.0
 */

/* Follows the Home Assistant UI language (hass.language), English for unknown. */
const TRANSLATIONS = {
  en: {
    status: {
      inactive:       "Off",
      ready:          "Ready to start",
      delayedstart:   "Delayed start",
      run:            "Running",
      pause:          "Paused",
      actionrequired: "Action required",
      finished:       "Finished",
      error:          "Error",
      aborting:       "Aborting",
    },
    ui: {
      name:       "Dishwasher",
      start:      "Start",
      stop:       "Stop",
      smart:      "Smart",
      doorOpen:   "Flap open!",
      doorClosed: "Flap closed",
      readyAt:    "Ready at",
      remaining:  "Remaining",
      description:"A complete dishwasher card with status, progress, program selection and control.",
    },
    editor: {
      name:            "Name",
      namePlaceholder: "e.g. Dishwasher",
      sensors:         "Sensors",
      statusSensor:    "Status sensor",
      remainingSensor: "Remaining time sensor",
      progressSensor:  "Progress sensor (optional, 0-100%)",
      controls:        "Controls",
      programSelector: "Program selector",
      startButton:     "Start / Pause button",
      stopButton:      "Stop button",
      optional:        "Optional",
      doorToggle:      "Flap / door sensor",
      doorSensor:      "Flap sensor",
      smartToggle:     "Smart control button",
      smartEntity:     "Smart switching entity (input_boolean)",
    },
    program: {
      eco50:            "Eco 50°C",
      auto1:            "Auto 35-45°",
      auto2:            "Auto 45-65°",
      auto3:            "Auto 65-75°",
      intensiv70:       "Intensive 70°C",
      intensiv45:       "Intensive 45°C",
      kurz60:           "Speed 60°C",
      quick45:          "Quick 45°C",
      quick65:          "Quick 65°C",
      nightwash:        "Night wash",
      machinecare:      "Machine care",
      prerinse:         "Pre-rinse",
      normal45:         "Normal 45°C",
      normal65:         "Normal 65°C",
      glas40:           "Glass 40°C",
      glass40:          "Glass 40°C",
      silence50:        "Silent 50°C",
      super60:          "Super 60°C",
      expresssparkle65: "Express Sparkle 65°C",
    },
  },

  ru: {
    status: {
      inactive:       "Выключено",
      ready:          "Готово к запуску",
      delayedstart:   "Отложенный старт",
      run:            "Работает",
      pause:          "Пауза",
      actionrequired: "Требуется действие",
      finished:       "Готово",
      error:          "Ошибка",
      aborting:       "Отмена",
    },
    ui: {
      name:       "Посудомойка",
      start:      "Старт",
      stop:       "Стоп",
      smart:      "Смарт",
      doorOpen:   "Дверца открыта!",
      doorClosed: "Дверца закрыта",
      readyAt:    "Готово в",
      remaining:  "Осталось",
      description:"Карточка посудомоечной машины со статусом, прогрессом, выбором программы и управлением.",
    },
    editor: {
      name:            "Название",
      namePlaceholder: "напр. Посудомойка",
      sensors:         "Датчики",
      statusSensor:    "Датчик статуса",
      remainingSensor: "Датчик оставшегося времени",
      progressSensor:  "Датчик прогресса (опционально, 0-100%)",
      controls:        "Управление",
      programSelector: "Выбор программы",
      startButton:     "Кнопка Старт / Пауза",
      stopButton:      "Кнопка Стоп",
      optional:        "Опционально",
      doorToggle:      "Датчик дверцы (вкл/выкл)",
      doorSensor:      "Датчик дверцы",
      smartToggle:     "Smart Toggle",
      smartEntity:     "Smart Entity (input_boolean)",
    },
    program: {
      eco50:            "Эко 50°C",
      auto1:            "Авто 35-45°",
      auto2:            "Авто 45-65°",
      auto3:            "Авто 65-75°",
      intensiv70:       "Интенсивная 70°C",
      intensiv45:       "Интенсивная 45°C",
      kurz60:           "Скоростная 60°C",
      quick45:          "Быстрая 45°C",
      quick65:          "Быстрая 65°C",
      nightwash:        "Ночная мойка",
      machinecare:      "Уход за машиной",
      prerinse:         "Ополаскивание",
      normal45:         "Обычная 45°C",
      normal65:         "Обычная 65°C",
      glas40:           "Стекло 40°C",
      glass40:          "Стекло 40°C",
      silence50:        "Тихая 50°C",
      super60:          "Супер 60°C",
      expresssparkle65: "Экспресс 65°C",
    },
  },

  nl: {
    status: {
      inactive:       "Uit",
      ready:          "Klaar om te starten",
      delayedstart:   "Uitgesteld",
      run:            "Bezig",
      pause:          "Gepauzeerd",
      actionrequired: "Actie vereist",
      finished:       "Gereed",
      error:          "Fout",
      aborting:       "Afbreken",
    },
    ui: {
      name:       "Vaatwasser",
      start:      "Start",
      stop:       "Stop",
      smart:      "Slim",
      doorOpen:   "Klep geopend!",
      doorClosed: "Klep gesloten",
      readyAt:    "Klaar om",
      remaining:  "Resterend",
      description:"Een complete vaatwasserkaart met status, voortgang, programmakeuze en bediening.",
    },
    editor: {
      name:            "Naam",
      namePlaceholder: "Bijv. Vaatwasser",
      sensors:         "Sensoren",
      statusSensor:    "Status sensor",
      remainingSensor: "Resterende tijd sensor",
      progressSensor:  "Voortgang sensor (optioneel, 0-100%)",
      controls:        "Bediening",
      programSelector: "Programma selector",
      startButton:     "Start / Pauze knop",
      stopButton:      "Stop knop",
      optional:        "Optioneel",
      doorToggle:      "Klep / deur sensor",
      doorSensor:      "Klep sensor",
      smartToggle:     "Slimme sturing knop",
      smartEntity:     "Slim schakelen entity (input_boolean)",
    },
    program: {
      eco50:            "Eco 50°C",
      auto1:            "Auto 35-45°",
      auto2:            "Auto 45-65°",
      auto3:            "Auto 65-75°",
      intensiv70:       "Intensief 70°C",
      intensiv45:       "Intensief 45°C",
      kurz60:           "Speed 60°C",
      quick45:          "Snel 45°C",
      quick65:          "Snel 65°C",
      nightwash:        "Nachtwas",
      machinecare:      "Machineonderhoud",
      prerinse:         "Voorspoelen",
      normal45:         "Normaal 45°C",
      normal65:         "Normaal 65°C",
      glas40:           "Glas 40°C",
      glass40:          "Glas 40°C",
      silence50:        "Stil 50°C",
      super60:          "Super 60°C",
      expresssparkle65: "Express Sparkle 65°C",
    },
  },
};

function dwTranslate(hass) {
  const raw = (hass && (hass.language || (hass.locale && hass.locale.language))) || "en";
  const base = String(raw).split("-")[0].toLowerCase();
  return TRANSLATIONS[base] || TRANSLATIONS.en;
}

class DishwasherCardEditor extends HTMLElement {
  constructor() {
    super();
    this._config = {};
    this._hass = null;
    this._rendered = false;
    this.attachShadow({ mode: "open" });
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._rendered) {
      this._buildDOM();
    } else {
      this.shadowRoot.querySelectorAll("ha-entity-picker").forEach((p) => (p.hass = hass));
    }
  }

  setConfig(config) {
    this._config = { ...config };
    if (this._rendered) this._updateValues();
  }

  _val(key, fallback) {
    return this._config[key] !== undefined ? this._config[key] : (fallback !== undefined ? fallback : "");
  }

  _buildDOM() {
    if (!this._hass) return;

    const t = dwTranslate(this._hass).editor;

    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; }
        .row { display:flex; flex-direction:column; gap:6px; margin-bottom:14px; }
        .row.hidden { display:none; }
        label { font-size:13px; font-weight:500; color:var(--primary-text-color); }
        ha-entity-picker, ha-textfield { display:block; width:100%; }
        .section-title {
          font-size:12px; font-weight:700; color:var(--primary-text-color);
          text-transform:uppercase; letter-spacing:0.05em;
          margin:12px 0 4px; opacity:0.6;
        }
        .toggle-row {
          display:flex; align-items:center; gap:12px;
          margin-bottom:14px; padding:10px 12px;
          background: var(--card-background-color, #1c1c1c);
          border:1px solid var(--divider-color, #333);
          border-radius:10px; cursor:pointer;
        }
        .toggle-row label { flex:1; margin:0; cursor:pointer; }
        .toggle-switch {
          position:relative; width:42px; height:24px; flex-shrink:0;
        }
        .toggle-switch input { opacity:0; width:0; height:0; position:absolute; }
        .toggle-slider {
          position:absolute; cursor:pointer; inset:0;
          background:rgba(255,255,255,0.15); border-radius:12px;
          transition:background .2s;
        }
        .toggle-slider:before {
          content:""; position:absolute; height:18px; width:18px;
          left:3px; bottom:3px; background:#fff; border-radius:50%;
          transition:transform .2s;
        }
        .toggle-switch input:checked + .toggle-slider {
          background: var(--primary-color, #03a9f4);
        }
        .toggle-switch input:checked + .toggle-slider:before {
          transform: translateX(18px);
        }
      </style>

      <div class="row">
        <label>${t.name}</label>
        <ha-textfield id="name" placeholder="${t.namePlaceholder}"></ha-textfield>
      </div>

      <div class="section-title">${t.sensors}</div>

      <div class="row">
        <label>${t.statusSensor}</label>
        <ha-entity-picker id="status_entity" allow-custom-entity></ha-entity-picker>
      </div>
      <div class="row">
        <label>${t.remainingSensor}</label>
        <ha-entity-picker id="remaining_time_entity" allow-custom-entity></ha-entity-picker>
      </div>
      <div class="row">
        <label>${t.progressSensor}</label>
        <ha-entity-picker id="progress_entity" allow-custom-entity></ha-entity-picker>
      </div>

      <div class="section-title">${t.controls}</div>

      <div class="row">
        <label>${t.programSelector}</label>
        <ha-entity-picker id="program_entity" allow-custom-entity></ha-entity-picker>
      </div>
      <div class="row">
        <label>${t.startButton}</label>
        <ha-entity-picker id="start_entity" allow-custom-entity></ha-entity-picker>
      </div>
      <div class="row">
        <label>${t.stopButton}</label>
        <ha-entity-picker id="stop_entity" allow-custom-entity></ha-entity-picker>
      </div>

      <div class="section-title">${t.optional}</div>

      <div class="toggle-row" id="toggleDoorRow">
        <label>${t.doorToggle}</label>
        <div class="toggle-switch">
          <input type="checkbox" id="show_door">
          <span class="toggle-slider"></span>
        </div>
      </div>
      <div class="row" id="row-door">
        <label>${t.doorSensor}</label>
        <ha-entity-picker id="door_entity" allow-custom-entity></ha-entity-picker>
      </div>

      <div class="toggle-row" id="toggleSmartRow">
        <label>${t.smartToggle}</label>
        <div class="toggle-switch">
          <input type="checkbox" id="show_smart">
          <span class="toggle-slider"></span>
        </div>
      </div>
      <div class="row" id="row-smart">
        <label>${t.smartEntity}</label>
        <ha-entity-picker id="smart_entity" allow-custom-entity></ha-entity-picker>
      </div>
    `;

    const nameField = this.shadowRoot.getElementById("name");
    nameField.value = this._val("name", "");
    nameField.addEventListener("change", (ev) => {
      this._config = { ...this._config, name: ev.target.value };
      this._fireChanged();
    });

    const pickerConfig = {
      status_entity:         ["sensor"],
      remaining_time_entity: ["sensor"],
      progress_entity:       ["sensor"],
      program_entity:        ["select"],
      start_entity:          ["button", "input_button", "select"],
      stop_entity:           ["button", "input_button"],
      door_entity:           ["sensor", "binary_sensor"],
      smart_entity:          ["input_boolean"],
    };
    Object.entries(pickerConfig).forEach(([key, domains]) => {
      const picker = this.shadowRoot.getElementById(key);
      picker.hass = this._hass;
      picker.value = this._val(key);
      picker.includeDomains = domains;
      picker.addEventListener("value-changed", (ev) => {
        if (ev.detail.value !== this._val(key)) {
          this._config = { ...this._config, [key]: ev.detail.value };
          this._fireChanged();
        }
      });
    });

    this._wireToggle("show_door", "toggleDoorRow", "row-door");
    this._wireToggle("show_smart", "toggleSmartRow", "row-smart");

    this._rendered = true;
  }

  _wireToggle(configKey, rowId, targetRowId) {
    const toggle = this.shadowRoot.getElementById(configKey);
    const row = this.shadowRoot.getElementById(rowId);
    const targetRow = this.shadowRoot.getElementById(targetRowId);

    toggle.checked = this._val(configKey, false);
    targetRow.classList.toggle("hidden", !toggle.checked);

    row.addEventListener("click", (e) => {
      if (e.target === toggle) return;
      toggle.checked = !toggle.checked;
      toggle.dispatchEvent(new Event("change"));
    });
    toggle.addEventListener("change", () => {
      this._config = { ...this._config, [configKey]: toggle.checked };
      targetRow.classList.toggle("hidden", !toggle.checked);
      this._fireChanged();
    });
  }

  _updateValues() {
    const nameField = this.shadowRoot.getElementById("name");
    if (nameField) nameField.value = this._val("name", "");

    [
      "status_entity", "remaining_time_entity", "progress_entity",
      "program_entity", "start_entity", "stop_entity",
      "door_entity", "smart_entity",
    ].forEach((key) => {
      const p = this.shadowRoot.getElementById(key);
      if (p) p.value = this._val(key);
    });

    ["show_door", "show_smart"].forEach((key) => {
      const t = this.shadowRoot.getElementById(key);
      if (t) t.checked = this._val(key, false);
    });

    const doorRow = this.shadowRoot.getElementById("row-door");
    if (doorRow) doorRow.classList.toggle("hidden", !this._val("show_door", false));
    const smartRow = this.shadowRoot.getElementById("row-smart");
    if (smartRow) smartRow.classList.toggle("hidden", !this._val("show_smart", false));
  }

  _fireChanged() {
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: true,
        composed: true,
      })
    );
  }
}
customElements.define("dishwasher-card-editor", DishwasherCardEditor);

class DishwasherCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._hass = null;
  }

  static getConfigElement() {
    return document.createElement("dishwasher-card-editor");
  }

  static getStubConfig() {
    return {
      name: "",
      status_entity: "",
      remaining_time_entity: "",
      progress_entity: "",
      program_entity: "",
      start_entity: "",
      stop_entity: "",
      show_door: false,
      door_entity: "",
      show_smart: false,
      smart_entity: "",
    };
  }

  setConfig(config) {
    this._config = { ...config };
    this._buildStructure();
    if (this._hass) this._update();
  }

  set hass(hass) {
    this._hass = hass;
    this._update();
  }

  getCardSize() {
    return 3;
  }

  _buildStructure() {
    const showDoor = this._config.show_door || false;
    const showSmart = this._config.show_smart || false;

    this.shadowRoot.innerHTML = `
      <ha-card>
        <div class="dw">
          <div class="dw-top">
            <div class="dw-iconwrap">
              <div class="dw-icon-bg" id="iconBg">
                <ha-icon icon="mdi:dishwasher" style="--mdc-icon-size:26px;color:inherit;display:block;"></ha-icon>
              </div>
              <div class="dw-ring" id="ring1" style="display:none;"></div>
              <div class="dw-ring dw-ring2" id="ring2" style="display:none;"></div>
            </div>
            <div class="dw-info">
              <span class="dw-name" id="cardName">Vaatwasser</span>
              <span class="dw-st" id="statusLabel">--</span>
              <span class="dw-deur" id="doorLabel" style="display:${showDoor ? "" : "none"};">--</span>
            </div>
          </div>

          <div class="dw-progress" id="progressSection" style="display:none;">
            <div class="dw-bar-bg">
              <div class="dw-bar" id="progressBar" style="width:0%;"></div>
            </div>
            <div class="dw-barrow">
              <span class="dw-pct" id="progressPct">0%</span>
              <span class="dw-eta" id="progressEta"></span>
            </div>
          </div>

          <div class="dw-selrow" id="programRow">
            <ha-icon icon="mdi:tune-variant" style="--mdc-icon-size:14px;color:rgba(255,255,255,0.4);flex-shrink:0;"></ha-icon>
            <select class="dw-sel" id="programSelect"></select>
            <ha-icon icon="mdi:chevron-down" style="--mdc-icon-size:13px;color:rgba(255,255,255,0.28);flex-shrink:0;pointer-events:none;"></ha-icon>
          </div>

          <div class="dw-btns" id="buttonsRow">
            <button class="dw-btn dw-smart" id="btnSmart" style="display:${showSmart ? "" : "none"};">
              <ha-icon icon="mdi:lightning-bolt" style="--mdc-icon-size:14px;display:block;margin-bottom:2px;color:inherit;"></ha-icon>
              <span id="btnSmartLabel"></span>
            </button>
            <button class="dw-btn dw-start" id="btnStart">
              <ha-icon icon="mdi:play" style="--mdc-icon-size:14px;display:block;margin-bottom:2px;color:inherit;"></ha-icon>
              <span id="btnStartLabel"></span>
            </button>
            <button class="dw-btn dw-stop" id="btnStop">
              <ha-icon icon="mdi:stop" style="--mdc-icon-size:14px;display:block;margin-bottom:2px;color:inherit;"></ha-icon>
              <span id="btnStopLabel"></span>
            </button>
          </div>
        </div>
      </ha-card>
      ${this._styles()}
    `;

    this._els = {
      iconBg: this.shadowRoot.getElementById("iconBg"),
      ring1: this.shadowRoot.getElementById("ring1"),
      ring2: this.shadowRoot.getElementById("ring2"),
      cardName: this.shadowRoot.getElementById("cardName"),
      statusLabel: this.shadowRoot.getElementById("statusLabel"),
      doorLabel: this.shadowRoot.getElementById("doorLabel"),
      progressSection: this.shadowRoot.getElementById("progressSection"),
      progressBar: this.shadowRoot.getElementById("progressBar"),
      progressPct: this.shadowRoot.getElementById("progressPct"),
      progressEta: this.shadowRoot.getElementById("progressEta"),
      programSelect: this.shadowRoot.getElementById("programSelect"),
      btnSmart: this.shadowRoot.getElementById("btnSmart"),
      btnStart: this.shadowRoot.getElementById("btnStart"),
      btnStop: this.shadowRoot.getElementById("btnStop"),
      btnSmartLabel: this.shadowRoot.getElementById("btnSmartLabel"),
      btnStartLabel: this.shadowRoot.getElementById("btnStartLabel"),
      btnStopLabel: this.shadowRoot.getElementById("btnStopLabel"),
      buttonsRow: this.shadowRoot.getElementById("buttonsRow"),
    };

    this._els.buttonsRow.style.gridTemplateColumns = showSmart ? "1fr 1fr 1fr" : "1fr 1fr";

    // Listeners wired once here; _update() only mutates values, never re-binds.
    this._els.programSelect.addEventListener("change", (e) => {
      e.stopPropagation();
      if (!this._hass || !this._config.program_entity) return;
      this._hass.callService("select", "select_option", {
        entity_id: this._config.program_entity,
        option: e.target.value,
      });
    });

    this._els.btnSmart.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!this._hass || !this._config.smart_entity) return;
      this._hass.callService("input_boolean", "toggle", {
        entity_id: this._config.smart_entity,
      });
    });

    this._els.btnStart.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!this._hass) return;
      // Dishwashers without a start button (e.g. Bosch/Home Connect) start by
      // writing the selected program to an "active program" select entity.
      const prog = this._config.program_entity && this._hass.states[this._config.program_entity];
      this._activate(this._config.start_entity, prog ? prog.state : undefined);
    });

    this._els.btnStop.addEventListener("click", (e) => {
      e.stopPropagation();
      this._activate(this._config.stop_entity);
    });
  }

  /* Press a button/input_button, or set a select option, depending on the entity's domain */
  _activate(entityId, selectOption) {
    if (!this._hass || !entityId) return;
    const domain = entityId.split(".")[0];
    if (domain === "select") {
      if (selectOption == null || selectOption === "") return;
      this._hass.callService("select", "select_option", { entity_id: entityId, option: selectOption });
    } else if (domain === "input_button") {
      this._hass.callService("input_button", "press", { entity_id: entityId });
    } else {
      this._hass.callService("button", "press", { entity_id: entityId });
    }
  }

  _styles() {
    return `<style>
      :host { display:block; }
      ha-card {
        background: none;
        border-radius: 28px;
        overflow: hidden;
        backdrop-filter: blur(3px) saturate(120%);
        -webkit-backdrop-filter: blur(3px) saturate(120%);
        box-shadow:
          inset 0 1px 2px rgba(255,255,255,0.35),
          inset 0 2px 4px rgba(0,0,0,0.15),
          0 2px 6px rgba(0,0,0,0.45);
        padding: 0 !important;
      }
      .dw {
        position: relative;
        padding: 14px 14px 13px;
        font-family: var(--primary-font-family, sans-serif);
        color: #fff;
        box-sizing: border-box;
        background: transparent;
      }
      .dw-top {
        display: flex;
        align-items: center;
        gap: 11px;
        margin-bottom: 12px;
      }
      .dw-iconwrap {
        position: relative;
        width: 48px; height: 48px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .dw-icon-bg {
        width: 42px; height: 42px;
        border-radius: 11px;
        border: 1px solid;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all .5s;
      }
      .dw-spin { animation: dw-wobble 1.8s ease-in-out infinite; }
      @keyframes dw-wobble {
        0%,100% { transform: rotate(0) scale(1); }
        25% { transform: rotate(-8deg) scale(1.07); }
        75% { transform: rotate(8deg) scale(1.07); }
      }
      .dw-ring {
        position: absolute;
        inset: -4px;
        border-radius: 15px;
        border: 1.5px solid rgba(2,111,161,0.5);
        animation: dw-ripple 2.4s ease-out infinite;
      }
      .dw-ring2 { animation-delay: 1.2s; }
      @keyframes dw-ripple {
        0% { opacity: .8; transform: scale(.8); }
        100% { opacity: 0; transform: scale(1.65); }
      }
      .dw-info {
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .dw-name {
        font-size: 14px;
        font-weight: 700;
        color: rgba(255,255,255,.92);
      }
      .dw-st {
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: .02em;
      }
      .dw-deur {
        font-size: 10.5px;
        font-weight: 500;
        letter-spacing: .02em;
        margin-top: 1px;
      }
      .dw-progress { margin-bottom: 11px; }
      .dw-bar-bg {
        height: 5px;
        background: rgba(255,255,255,.12);
        border-radius: 6px;
        overflow: hidden;
      }
      .dw-bar {
        height: 100%;
        background: linear-gradient(90deg, #014d73, #026FA1, #014d73);
        background-size: 200%;
        border-radius: 6px;
        animation: dw-shimmer 2.5s linear infinite;
        transition: width 1.5s ease;
      }
      @keyframes dw-shimmer {
        0% { background-position: 200%; }
        100% { background-position: -200%; }
      }
      .dw-barrow {
        display: flex;
        justify-content: space-between;
        margin-top: 5px;
        font-size: 11px;
      }
      .dw-pct { color: #026FA1; font-weight: 700; }
      .dw-eta { color: rgba(255,255,255,.45); }
      .dw-eta strong { color: rgba(255,255,255,.85); }

      .dw-selrow {
        display: flex;
        align-items: center;
        gap: 7px;
        background: rgba(255,255,255,.08);
        border: 1px solid rgba(255,255,255,.13);
        border-radius: 10px;
        padding: 7px 9px;
        margin-bottom: 9px;
      }
      .dw-sel {
        flex: 1;
        background: transparent;
        border: none;
        color: rgba(255,255,255,.88);
        font-size: 12.5px;
        font-weight: 500;
        outline: none;
        cursor: pointer;
        -webkit-appearance: none;
        appearance: none;
        font-family: inherit;
      }
      .dw-sel option { background: #2a2d35; color: #fff; }

      .dw-btns {
        display: grid;
        gap: 7px;
      }
      .dw-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border: 1px solid;
        border-radius: 10px;
        padding: 9px 4px 8px;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        transition: opacity .15s, transform .12s;
        letter-spacing: .02em;
        line-height: 1.3;
        font-family: inherit;
        background: none;
      }
      .dw-btn:hover { opacity: .82; }
      .dw-btn:active { transform: scale(.91); opacity: .55; }
      .dw-smart {
        background: rgba(255,255,255,.07);
        border-color: rgba(255,255,255,.14);
        color: rgba(255,255,255,.6);
      }
      .dw-smart-on {
        background: rgba(2,111,161,.14);
        border-color: rgba(2,111,161,.32);
        color: #026FA1;
      }
      .dw-start {
        background: rgba(76,175,133,.14);
        border-color: rgba(76,175,133,.28);
        color: #4caf85;
      }
      .dw-stop {
        background: rgba(239,112,112,.10);
        border-color: rgba(239,112,112,.22);
        color: #ef7070;
      }
    </style>`;
  }

  _update() {
    if (!this._els || !this._hass) return;

    const t = dwTranslate(this._hass);

    this._els.cardName.textContent = this._config.name || t.ui.name;

    this._els.btnSmartLabel.textContent = t.ui.smart;
    this._els.btnStartLabel.textContent = t.ui.start;
    this._els.btnStopLabel.textContent = t.ui.stop;

    const statusEntity = this._config.status_entity;
    const statusObj = statusEntity ? this._hass.states[statusEntity] : null;
    const status = statusObj ? statusObj.state : "inactive";
    const isRun = status === "run";
    const statusLabel = t.status[status] || status;

    const smartEntity = this._config.smart_entity;
    const smartObj = smartEntity ? this._hass.states[smartEntity] : null;
    const smartOn = smartObj ? smartObj.state === "on" : false;

    let sc, ic, ibb, ibd;
    if (isRun) {
      sc = "#026FA1"; ic = "#026FA1";
      ibb = "rgba(2,111,161,0.15)"; ibd = "rgba(2,111,161,0.30)";
    } else if (status === "finished") {
      sc = "#66bb6a"; ic = "#66bb6a";
      ibb = "rgba(102,187,106,0.12)"; ibd = "rgba(102,187,106,0.25)";
    } else if (status === "error" || status === "actionrequired") {
      sc = "#ef5350"; ic = "#ef5350";
      ibb = "rgba(239,83,80,0.12)"; ibd = "rgba(239,83,80,0.25)";
    } else if (smartOn && status === "ready") {
      sc = "#ffa726"; ic = "#ffa726";
      ibb = "rgba(255,167,38,0.12)"; ibd = "rgba(255,167,38,0.28)";
    } else {
      sc = "rgba(255,255,255,0.38)"; ic = "rgba(255,255,255,0.50)";
      ibb = "rgba(255,255,255,0.07)"; ibd = "rgba(255,255,255,0.12)";
    }

    this._els.statusLabel.textContent = statusLabel;
    this._els.statusLabel.style.color = sc;

    this._els.iconBg.style.background = ibb;
    this._els.iconBg.style.borderColor = ibd;
    this._els.iconBg.style.color = ic;
    this._els.iconBg.style.filter = isRun ? "drop-shadow(0 0 7px rgba(2,111,161,.55))" : "";
    this._els.iconBg.classList.toggle("dw-spin", isRun);

    this._els.ring1.style.display = isRun ? "" : "none";
    this._els.ring2.style.display = isRun ? "" : "none";

    if (this._config.show_door && this._config.door_entity) {
      this._els.doorLabel.style.display = "";
      const doorObj = this._hass.states[this._config.door_entity];
      const doorState = doorObj ? doorObj.state : "";
      const doorOpen = ["open", "Open", "on"].includes(doorState);
      this._els.doorLabel.textContent = doorOpen ? t.ui.doorOpen : t.ui.doorClosed;
      this._els.doorLabel.style.color = doorOpen ? "#ef5350" : "rgba(255,255,255,0.35)";
    } else {
      this._els.doorLabel.style.display = "none";
    }

    if (isRun) {
      this._els.progressSection.style.display = "";

      const progEntity = this._config.progress_entity;
      const progObj = progEntity ? this._hass.states[progEntity] : null;
      if (progObj && !["unknown", "unavailable", "none", ""].includes(progObj.state)) {
        const pct = Math.round(parseFloat(progObj.state) || 0);
        this._els.progressBar.style.width = Math.min(100, Math.max(0, pct)) + "%";
        this._els.progressPct.textContent = pct + "%";
      } else {
        // No progress sensor — show full shimmer bar
        this._els.progressBar.style.width = "100%";
        this._els.progressPct.textContent = "";
      }

      const etaEntity = this._config.remaining_time_entity;
      const etaObj = etaEntity ? this._hass.states[etaEntity] : null;
      if (etaObj && !["unknown", "unavailable", "none", ""].includes(etaObj.state)) {
        try {
          const ts = new Date(etaObj.state);
          if (!isNaN(ts.getTime())) {
            const hh = String(ts.getHours()).padStart(2, "0");
            const mm = String(ts.getMinutes()).padStart(2, "0");
            this._els.progressEta.innerHTML = `${t.ui.readyAt} <strong>${hh}:${mm}</strong>`;
          } else {
            this._els.progressEta.innerHTML = `${t.ui.remaining}: <strong>${etaObj.state}</strong>`;
          }
        } catch (e) {
          this._els.progressEta.innerHTML = `${t.ui.remaining}: <strong>${etaObj.state}</strong>`;
        }
      } else {
        this._els.progressEta.textContent = "";
      }
    } else {
      this._els.progressSection.style.display = "none";
    }

    const programEntity = this._config.program_entity;
    const programObj = programEntity ? this._hass.states[programEntity] : null;
    if (programObj) {
      const options = programObj.attributes.options || [];
      const current = programObj.state;
      const select = this._els.programSelect;
      // Only rebuild if options changed
      const optKey = options.join("|");
      if (select.dataset.optKey !== optKey) {
        select.innerHTML = options.map((opt) => {
          const label = this._formatProgramName(opt, t.program);
          return `<option value="${opt}"${opt === current ? " selected" : ""}>${label}</option>`;
        }).join("");
        select.dataset.optKey = optKey;
      } else {
        select.value = current;
      }
    }

    if (this._config.show_smart) {
      this._els.btnSmart.style.display = "";
      this._els.btnSmart.classList.toggle("dw-smart-on", smartOn);
      this._els.buttonsRow.style.gridTemplateColumns = "1fr 1fr 1fr";
    } else {
      this._els.btnSmart.style.display = "none";
      this._els.buttonsRow.style.gridTemplateColumns = "1fr 1fr";
    }
  }

  _formatProgramName(raw, programs) {
    // Normalize to a canonical key: strip integration prefixes, lowercase,
    // drop dots/underscores (e.g. "eco_50" and "Eco50" -> "eco50").
    const key = raw
      .replace(/^(dishcare[._]dishwasher[._]program[._]|bsh[._]common[._]program[._])/i, "")
      .toLowerCase()
      .replace(/[._]/g, "");

    if (programs && programs[key]) return programs[key];

    // Fallback: clean up the stripped raw name
    const cleaned = raw
      .replace(/^(dishcare[._]dishwasher[._]program[._]|bsh[._]common[._]program[._])/i, "")
      .toLowerCase()
      .replace(/[._]/g, " ")
      .trim();
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }
}

customElements.define("dishwasher-card", DishwasherCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "dishwasher-card",
  name: "Dishwasher Card",
  description:
    "A dishwasher card with status, progress, program selection and control.",
  preview: true,
  documentationURL: "https://github.com/wormi4ok/dishwasher-card",
});

console.info(
  "%c DISHWASHER-CARD %c v1.1.0 ",
  "color:#fff;background:#026FA1;font-weight:bold;padding:2px 6px;border-radius:4px 0 0 4px;",
  "color:#026FA1;background:#f0f0f0;font-weight:bold;padding:2px 6px;border-radius:0 4px 4px 0;"
);
