const storagePrefix = "hebrewClaudeCourse:";

function storageKey(name) {
  return `${storagePrefix}${name}`;
}

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.textContent = theme === "dark" ? "מצב בהיר" : "מצב כהה";
  });
}

function initTheme() {
  const saved = localStorage.getItem(storageKey("theme")) || "light";
  applyTheme(saved);

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = document.body.classList.contains("dark") ? "light" : "dark";
      localStorage.setItem(storageKey("theme"), next);
      applyTheme(next);
    });
  });
}

function initCopyButtons() {
  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = document.getElementById(button.dataset.copyTarget);
      if (!target) return;

      await copyText(target.innerText.trim());
      button.classList.add("copied");
      button.textContent = "הועתק";

      setTimeout(() => {
        button.classList.remove("copied");
        button.textContent = "העתק";
      }, 1400);
    });
  });
}

async function copyText(text) {
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function initCheckboxes(selector, keyName) {
  document.querySelectorAll(selector).forEach((input) => {
    const key = storageKey(`${keyName}:${input.dataset[keyName]}`);
    input.checked = localStorage.getItem(key) === "true";

    input.addEventListener("change", () => {
      localStorage.setItem(key, String(input.checked));
      updateHomeStatuses();
    });
  });
}

function updateHomeStatuses() {
  document.querySelectorAll("[data-status-for]").forEach((badge) => {
    const key = storageKey(`progress:${badge.dataset.statusFor}`);
    const done = localStorage.getItem(key) === "true";
    badge.textContent = done ? "הושלם" : "לא הושלם";
    badge.classList.toggle("done", done);
  });
}

initTheme();
initCopyButtons();
initCheckboxes("[data-progress]", "progress");
initCheckboxes("[data-task]", "task");
updateHomeStatuses();
