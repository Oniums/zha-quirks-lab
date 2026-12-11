// SNZB-09P dashboard card, distributed with ZHA Quirks Lab.
(function registerCard() {
  const type = "zha-lab-snzb09p-card";
  if (customElements.get(type)) return;

  const fields = {
    alarm_active: "switch",
    alarm_sound_enable: "switch",
    alarm_light_enable: "switch",
    alarm_sound_type: "select",
    alarm_volume_level: "select",
    alarm_duration: "number",
    external_power: "binary_sensor",
    tamper: "binary_sensor",
    battery: "sensor",
  };
  const labels = {
    en: {
      device: "Device",
      choose: "Select an SNZB-09P",
      missing: "No ZHA SNZB-09P found.",
      idle: "Standby",
      active: "Alarm active",
      unavailable: "Unavailable",
      pick: "Select an SNZB-09P in the card editor.",
      check:
        "Check that the 09P entities are enabled and the device is online.",
      start: "Start alarm",
      stop: "Stop alarm",
      confirm: "Sound the alarm?",
      yes: "Start now",
      cancel: "Cancel",
      battery: "Battery",
      power: "Power",
      plugged: "External",
      portable: "Battery",
      tamper: "Tamper",
      closed: "Normal",
      opened: "Triggered",
      settings: "Alarm settings",
      tone: "Tone",
      volume: "Volume",
      duration: "Duration (s)",
      apply: "Apply",
      sound: "Sound",
      light: "Light",
      error: "Action failed",
      working: "Sending…",
      renamed: "Configured device unavailable",
    },
    zh: {
      device: "设备",
      choose: "选择一台 SNZB-09P",
      missing: "未找到通过 ZHA 配对的 SNZB-09P。",
      idle: "待机",
      active: "报警中",
      unavailable: "不可用",
      pick: "请在卡片编辑器中选择一台 SNZB-09P。",
      check: "请检查设备是否在线，以及 09P 对应实体是否已启用。",
      start: "启动报警",
      stop: "停止报警",
      confirm: "确认让这台设备响铃？",
      yes: "确认启动",
      cancel: "取消",
      battery: "电量",
      power: "供电",
      plugged: "外部电源",
      portable: "电池",
      tamper: "防拆",
      closed: "正常",
      opened: "已触发",
      settings: "报警设置",
      tone: "音色",
      volume: "音量",
      duration: "时长（秒）",
      apply: "应用",
      sound: "报警声",
      light: "报警灯",
      error: "操作失败",
      working: "正在发送…",
      renamed: "所选设备不可用",
    },
  };
  const strings = (hass) =>
    /^zh/i.test(hass?.language || navigator.language) ? labels.zh : labels.en;
  const isSiren = (d) =>
    d?.model?.trim().toUpperCase() === "SNZB-09P" &&
    !d.disabled_by &&
    d.identifiers?.some(([domain]) => domain === "zha");
  const nameOf = (d) => d?.name_by_user || d?.name || "SNZB-09P";
  const candidates = (hass) =>
    Object.values(hass?.devices || {})
      .filter(isSiren)
      .sort((a, b) => nameOf(a).localeCompare(nameOf(b)));
  const available = (state) =>
    state && !["unknown", "unavailable"].includes(state.state);
  const binary = (state) => state && ["on", "off"].includes(state.state);
  const icon = (name) =>
    `<ha-icon icon="mdi:${name}" aria-hidden="true"></ha-icon>`;
  const style = `
    :host{display:block;color:var(--primary-text-color);font-family:var(--ha-font-family-body,inherit)}
    ha-card{display:block;overflow:hidden;background:var(--ha-card-background,var(--card-background-color,#fff))}
    .body{padding:20px;display:grid;gap:16px} .header,.actions,.line,.switches,summary{display:flex;align-items:center;gap:10px}
    .mark{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:var(--secondary-background-color,#eff4f3);color:var(--primary-color,#15786f)}
    .mark ha-icon{--mdc-icon-size:26px}.active .mark{background:var(--error-color,#ba3939);color:white}
    .title{font-size:1.08rem;font-weight:650;line-height:1.35;overflow-wrap:anywhere}
    .status,.label,.hint{color:var(--secondary-text-color,#606a70);font-size:.83rem}.status{display:flex;align-items:center;gap:6px;margin-top:3px}
    .dot{width:7px;height:7px;border-radius:50%;background:var(--secondary-text-color)}.idle .dot{background:var(--success-color,#278160)}.active .dot{background:var(--error-color,#ba3939)}
    .metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.metric{display:grid;gap:5px}.metric b{font-weight:600;font-size:.95rem}
    .label ha-icon{--mdc-icon-size:15px;margin-inline-end:4px}.warn{color:var(--error-color,#ba3939)}button,select,input{font:inherit;color:inherit}
    button,select,input[type=number]{box-sizing:border-box;border:1px solid var(--divider-color,#d1d8d8);background:var(--card-background-color,#fff);border-radius:9px;min-height:40px;padding:6px 11px}
    button{cursor:pointer;font-weight:600}button:disabled,select:disabled,input:disabled{cursor:default;opacity:.55}
    .actions{flex-wrap:wrap}.actions button{min-height:42px}.stop,.yes{color:var(--text-primary-color,white);background:var(--error-color,#ae3035);border-color:transparent}
    details{border-top:1px solid var(--divider-color,#dde1df);padding-top:9px}summary{min-height:36px;cursor:pointer;justify-content:space-between;font-weight:600;list-style:none}
    summary::-webkit-details-marker{display:none}summary ha-icon{--mdc-icon-size:18px}details[open] summary ha-icon{transform:rotate(180deg)}
    .settings{display:grid;gap:13px;margin-top:12px}.line{justify-content:space-between;flex-wrap:wrap}.line select,.line input{min-width:0;max-width:100%}
    .line select{width:58%}.line input{width:5rem}.switches{flex-wrap:wrap;gap:18px}.switches label{display:flex;align-items:center;min-height:36px;gap:5px;cursor:pointer}
    input[type=checkbox]{width:18px;height:18px;accent-color:var(--primary-color,#15786f)}.error{color:var(--error-color,#ae3035);overflow-wrap:anywhere}
    [hidden]{display:none!important}:focus-visible{outline:2px solid var(--primary-color,#15786f);outline-offset:2px}
  `;

  class SirenCard extends HTMLElement {
    static getConfigElement() {
      return document.createElement(`${type}-editor`);
    }
    static getStubConfig(hass) {
      const devices = candidates(hass);
      return devices.length === 1 ? { device: devices[0].id } : {};
    }
    getCardSize() {
      return 4;
    }
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.shadowRoot.innerHTML = `<style>${style}</style><ha-card><div class="body">
        <div class="header"><div class="mark">${icon("alarm-light-outline")}</div><div><div class="title"></div><div class="status"><i class="dot"></i><span role="status"></span></div></div></div>
        <div class="hint" hidden></div>
        <div class="metrics">${[
          ["battery", "battery-medium"],
          ["power", "power-plug-outline"],
          ["tamper", "shield-alert-outline"],
        ]
          .map(
            ([id, symbol]) =>
              `<div class="metric"><span class="label">${icon(symbol)}<span data-label="${id}"></span></span><b id="${id}"></b></div>`,
          )
          .join("")}</div>
        <div class="actions"><span id="question" hidden></span><button id="alarm"></button><button id="cancel" hidden></button></div>
        <details><summary><span data-label="settings"></span>${icon("chevron-down")}</summary><div class="settings">
          <label class="line"><span data-label="tone"></span><select id="alarm_sound_type"></select></label>
          <label class="line"><span data-label="volume"></span><select id="alarm_volume_level"></select></label>
          <form class="line"><label for="alarm_duration" data-label="duration"></label><div><input id="alarm_duration" type="number" required> <button id="apply" type="submit"></button></div></form>
          <div class="switches"><label><input type="checkbox" id="alarm_sound_enable"><span data-label="sound"></span></label><label><input type="checkbox" id="alarm_light_enable"><span data-label="light"></span></label></div>
        </div></details><div class="error" role="alert" hidden></div></div></ha-card>`;
      this.$ = (selector) => this.shadowRoot.querySelector(selector);
      this.pending = new Set();
      this.$("#alarm").onclick = () => {
        const state = this.states.alarm_active;
        if (!binary(state)) return;
        if (state.state === "off" && !this.confirming) {
          this.confirming = true;
          this.render();
          this.$("#cancel").focus();
          return;
        }
        this.confirming = false;
        this.send(
          "alarm_active",
          state.state === "on" ? "turn_off" : "turn_on",
        );
      };
      this.$("#cancel").onclick = () => {
        this.confirming = false;
        this.render();
        this.$("#alarm").focus();
      };
      for (const key of ["alarm_sound_type", "alarm_volume_level"]) {
        this.$(`#${key}`).onchange = (e) =>
          this.send(key, "select_option", { option: e.target.value });
      }
      for (const key of ["alarm_sound_enable", "alarm_light_enable"]) {
        this.$(`#${key}`).onchange = (e) =>
          this.send(key, e.target.checked ? "turn_on" : "turn_off");
      }
      this.$("form").onsubmit = (e) => {
        e.preventDefault();
        const input = this.$("#alarm_duration");
        if (input.reportValidity())
          this.send("alarm_duration", "set_value", {
            value: input.valueAsNumber,
          });
      };
    }
    setConfig(config) {
      if (config.device !== undefined && typeof config.device !== "string")
        throw Error("Invalid device ID");
      if (config.device !== this.deviceId) {
        this.confirming = false;
        this.pending = new Set();
        this.error = "";
        this.registry = null;
        this.$("details").open = false;
      }
      this.deviceId = config.device;
      this.render();
    }
    set hass(value) {
      const previous = this._hass;
      this._hass = value;
      if (
        previous &&
        previous.language === value.language &&
        previous.locale === value.locale &&
        previous.entities === value.entities &&
        previous.devices === value.devices &&
        this.entries &&
        this.entries.every(
          (entry) =>
            previous.states[entry.entity_id] === value.states[entry.entity_id],
        )
      )
        return;
      this.render();
    }
    disconnectedCallback() {
      this.confirming = false;
    }
    connectedCallback() {
      this.render();
    }
    collect() {
      const hass = this._hass;
      if (this.registry !== hass.entities || !this.entries) {
        this.registry = hass.entities;
        this.entries = Object.values(hass.entities || {}).filter(
          (e) =>
            this.deviceId &&
            e.device_id === this.deviceId &&
            e.platform === "zha",
        );
      }
      const states = {};
      for (const entry of this.entries) {
        const entity = hass.states[entry.entity_id];
        if (!entity) continue;
        const domain = entry.entity_id.split(".")[0];
        const key =
          domain === "sensor" && entity.attributes.device_class === "battery"
            ? "battery"
            : entry.translation_key;
        if (fields[key] === domain) states[key] = entity;
      }
      return states;
    }
    async send(key, action, data = {}) {
      const entity = this.states[key];
      if (!available(entity) || this.pending.has(key)) return;
      const pending = this.pending;
      pending.add(key);
      this.error = "";
      this.render();
      try {
        await this._hass.callService(fields[key], action, {
          entity_id: entity.entity_id,
          ...data,
        });
      } catch (err) {
        if (pending === this.pending)
          this.error = `${strings(this._hass).error} · ${err?.message || String(err)}`;
      } finally {
        pending.delete(key);
        this.render();
      }
    }
    render() {
      const hass = this._hass;
      if (!hass) return;
      const t = strings(hass);
      const device = hass.devices?.[this.deviceId];
      this.states = isSiren(device) ? this.collect() : {};
      const s = this.states;
      const alarm = s.alarm_active;
      const on = alarm?.state === "on";
      if (on || !binary(alarm)) this.confirming = false;
      this.$(".body").className =
        `body ${binary(alarm) ? (on ? "active" : "idle") : ""}`;
      this.$(".title").textContent = nameOf(device);
      this.$("[role=status]").textContent = binary(alarm)
        ? on
          ? t.active
          : t.idle
        : t.unavailable;
      const hint = this.$(".hint");
      hint.textContent = !this.deviceId
        ? t.pick
        : !device
          ? t.renamed
          : t.check;
      hint.hidden = Boolean(binary(alarm));
      this.shadowRoot.querySelectorAll("[data-label]").forEach((el) => {
        el.textContent = t[el.dataset.label];
      });
      this.$("#battery").textContent = available(s.battery)
        ? `${s.battery.state}${s.battery.attributes.unit_of_measurement || "%"}`
        : "—";
      this.$("#power").textContent = binary(s.external_power)
        ? s.external_power.state === "on"
          ? t.plugged
          : t.portable
        : "—";
      this.$("#tamper").textContent = binary(s.tamper)
        ? s.tamper.state === "on"
          ? t.opened
          : t.closed
        : "—";
      this.$("#tamper").classList.toggle("warn", s.tamper?.state === "on");
      const button = this.$("#alarm");
      button.disabled = !binary(alarm) || this.pending.has("alarm_active");
      button.textContent = this.pending.has("alarm_active")
        ? t.working
        : on
          ? t.stop
          : this.confirming
            ? t.yes
            : t.start;
      button.className = on ? "stop" : this.confirming ? "yes" : "";
      this.$("#question").textContent = t.confirm;
      this.$("#question").hidden = this.$("#cancel").hidden = !this.confirming;
      this.$("#cancel").textContent = t.cancel;
      for (const key of ["alarm_sound_type", "alarm_volume_level"]) {
        const el = this.$(`#${key}`);
        const state = s[key];
        const values = state?.attributes.options || [];
        const signature = JSON.stringify([hass.language, values]);
        if (signature !== el.dataset.options) {
          el.dataset.options = signature;
          el.replaceChildren(
            ...values.map(
              (v) => new Option(hass.formatEntityState?.(state, v) || v, v),
            ),
          );
        }
        el.value = state?.state || "";
        el.disabled =
          !available(state) || !values.length || this.pending.has(key);
      }
      const duration = this.$("#alarm_duration");
      const durationState = s.alarm_duration;
      duration.min = durationState?.attributes.min ?? 1;
      duration.max = durationState?.attributes.max ?? 900;
      duration.step = durationState?.attributes.step ?? 1;
      duration.disabled =
        !available(durationState) || this.pending.has("alarm_duration");
      if (this.durationSource !== durationState || duration.disabled) {
        duration.value = available(durationState) ? durationState.state : "";
        this.durationSource = durationState;
      }
      this.$("#apply").textContent = t.apply;
      this.$("#apply").disabled = duration.disabled;
      for (const key of ["alarm_sound_enable", "alarm_light_enable"]) {
        const el = this.$(`#${key}`);
        el.checked = s[key]?.state === "on";
        el.indeterminate = !binary(s[key]);
        el.disabled = !binary(s[key]) || this.pending.has(key);
      }
      this.$(".error").textContent = this.error || "";
      this.$(".error").hidden = !this.error;
    }
  }

  class SirenEditor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.shadowRoot.innerHTML = `<style>:host{display:block}label{display:grid;gap:8px}select{padding:10px;font:inherit;color:var(--primary-text-color);background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:8px}</style><label><span></span><select></select></label>`;
      this.select = this.shadowRoot.querySelector("select");
      this.select.onchange = () => {
        this.config = { ...this.config, device: this.select.value };
        this.dispatchEvent(
          new CustomEvent("config-changed", {
            detail: { config: this.config },
            bubbles: true,
            composed: true,
          }),
        );
      };
    }
    set hass(hass) {
      this._hass = hass;
      this.render();
    }
    setConfig(config) {
      this.config = config;
      this.render();
    }
    render() {
      if (!this._hass || !this.config) return;
      const t = strings(this._hass);
      const devices = candidates(this._hass);
      this.shadowRoot.querySelector("span").textContent = t.device;
      const options = devices.map((d) => {
        const area = this._hass.areas?.[d.area_id]?.name;
        const name = nameOf(d);
        const duplicate = devices.some(
          (other) =>
            other.id !== d.id &&
            nameOf(other) === name &&
            other.area_id === d.area_id,
        );
        const label = [name, area, duplicate ? d.id.slice(-6) : ""]
          .filter(Boolean)
          .join(" · ");
        return [label, d.id];
      });
      if (
        this.config.device &&
        !devices.some((d) => d.id === this.config.device)
      )
        options.push([t.renamed, this.config.device]);
      const choices = [[devices.length ? t.choose : t.missing, ""], ...options];
      const signature = JSON.stringify(choices);
      if (signature !== this.signature) {
        this.select.replaceChildren(
          ...choices.map(([name, id]) => new Option(name, id)),
        );
        this.select.options[0].disabled = true;
        this.signature = signature;
      }
      this.select.value = this.config.device || "";
    }
  }

  customElements.define(`${type}-editor`, SirenEditor);
  customElements.define(type, SirenCard);
  window.customCards ??= [];
  window.customCards.push({
    type,
    name: "SNZB-09P · Siren",
    description: "SNZB-09P 声光报警器控制卡 / Indoor siren controls",
    preview: false,
  });
})();
