const DEFAULT_PREFERENCES = {
  excerptInThirdRow: true,
  excerptFontSize: "0.9em",
  excerptContrast: "low",
  excerptColorLight: "#71717a",
  excerptColorDark: "#71717a",
};

const HEX_COLOR = /^#[0-9a-f]{6}$/i;
function isValidFontSize(value) {
  return typeof value === "string" && CSS.supports("font-size", value);
}

async function main() {
  const status = document.getElementById("status");
  let statusHideTimeout = null;

  const setStatus = (text, autohide = true) => {
    clearTimeout(statusHideTimeout);
    status.textContent = text;
    if (autohide) {
      statusHideTimeout = setTimeout(() => {
        status.textContent = "";
      }, 2000);
    }
  };

  const contrastSelect = document.getElementById("excerptContrast");
  const colorPickers = ["excerptColorLight", "excerptColorDark"].map(id => document.getElementById(id));
  const updateColorPickers = () => {
    for (const picker of colorPickers) picker.disabled = contrastSelect.value !== "custom";
  };

  // Each setting knows how to read and write its control, and how to validate
  // (and normalize) a value. read() returns null for an invalid entry.
  const settings = {
    excerptInThirdRow: {
      element: document.getElementById("excerptInThirdRow"),
      read() { return this.element.checked; },
      write(value) { this.element.checked = value === true; },
    },
    excerptFontSize: {
      element: document.getElementById("excerptFontSize"),
      read() {
        // An empty field restores the default.
        const value = this.element.value.trim() || DEFAULT_PREFERENCES.excerptFontSize;
        return isValidFontSize(value) ? value : null;
      },
      write(value) {
        this.element.value = isValidFontSize(value) ? value : DEFAULT_PREFERENCES.excerptFontSize;
        this.element.setAttribute("aria-invalid", "false");
      },
      invalidMessage: "Invalid font size. Please enter a CSS font size, e.g. 0.9em.",
    },
    excerptContrast: {
      element: contrastSelect,
      read() { return this.element.value; },
      write(value) {
        this.element.value = value;
        if (this.element.selectedIndex < 0) this.element.value = DEFAULT_PREFERENCES.excerptContrast;
        updateColorPickers();
      },
      // Picker state is managed by updateColorPickers().
      enable() { this.element.disabled = false; },
      lock() { this.element.disabled = true; },
    },
    ...Object.fromEntries(colorPickers.map(picker => [picker.id, {
      element: picker,
      read: () => picker.value,
      write(value) { picker.value = HEX_COLOR.test(value) ? value : DEFAULT_PREFERENCES[picker.id]; },
      enable: updateColorPickers,
      lock() { picker.disabled = true; },
    }])),
  };

  const saved = {};

  for (const [key, setting] of Object.entries(settings)) {
    setting.reset = document.getElementById(`${key}Reset`);
    setting.enable ??= function () { this.element.disabled = false; };
    setting.lock ??= function () { this.element.disabled = true; };
  }

  const showValue = (key, value) => {
    const setting = settings[key];
    setting.write(value);
    setting.reset.hidden = setting.read() === DEFAULT_PREFERENCES[key];
  };

  const commit = async (key, value) => {
    const setting = settings[key];
    if (value === saved[key]) {
      showValue(key, value);
      setStatus("");
      return;
    }
    setting.lock();
    setting.reset.disabled = true;
    showValue(key, value);
    try {
      setStatus("Saving preferences...", false);
      await browser.storage.local.set({ [key]: value });
      saved[key] = value;
      setStatus("Preferences saved.");
    } catch (error) {
      showValue(key, saved[key]);
      setStatus("Could not save preferences. Please try again.");
      console.error(error);
    } finally {
      setting.reset.disabled = false;
      setting.enable();
    }
  };

  try {
    setStatus("Loading preferences...", false);
    const preferences = await browser.storage.local.get(DEFAULT_PREFERENCES);
    for (const key of Object.keys(settings)) {
      showValue(key, preferences[key]);
      saved[key] = settings[key].read();
    }
    for (const setting of Object.values(settings)) setting.enable();
    setStatus("");
  } catch (error) {
    setStatus("Could not load preferences. Please reopen this page to try again.");
    console.error(error);
    return;
  }

  for (const [key, setting] of Object.entries(settings)) {
    setting.element.addEventListener("change", () => {
      const value = setting.read();
      if (value === null) {
        setStatus(setting.invalidMessage, false);
        return;
      }
      commit(key, value);
    });
    setting.reset.addEventListener("click", () => commit(key, DEFAULT_PREFERENCES[key]));
  }

  const fontSizeInput = settings.excerptFontSize.element;
  fontSizeInput.addEventListener("input", () => {
    const value = fontSizeInput.value.trim();
    fontSizeInput.setAttribute("aria-invalid", String(value !== "" && !isValidFontSize(value)));
    // Offer the reset while typing, including for invalid entries (read() returns null).
    settings.excerptFontSize.reset.hidden =
      settings.excerptFontSize.read() === DEFAULT_PREFERENCES.excerptFontSize;
  });
}

main();
