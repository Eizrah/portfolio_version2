<template>
  <button
    type="button"
    class="theme-btn"
    :class="{ 'is-dark': isDarkMode }"
    @click="toggleTheme"
    :title="isDarkMode ? 'Mode clair' : 'Mode sombre'"
    :aria-label="isDarkMode ? 'Mode clair' : 'Mode sombre'"
    :aria-pressed="isDarkMode"
  >
    <span class="theme-thumb" aria-hidden="true"></span>
    <span class="theme-option" :class="{ active: !isDarkMode }">
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path
          d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
        />
      </svg>
    </span>
    <span class="theme-option" :class="{ active: isDarkMode }">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </span>
  </button>
</template>

<script setup>
import { useTheme } from "@/theme";

const { isDarkMode, toggleTheme } = useTheme();
</script>

<style scoped>
.theme-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 82px;
  height: 40px;
  padding: 3px;
  border: 1px solid var(--border-color);
  border-radius: 9999px;
  background: var(--bg-card);
  cursor: pointer;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.theme-btn:hover {
  border-color: var(--accent-cyan);
  box-shadow: 0 0 15px rgba(0, 217, 255, 0.2);
}

.theme-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: calc(50% - 3px);
  height: calc(100% - 6px);
  border-radius: 9999px;
  background: linear-gradient(135deg, var(--accent-cyan), var(--accent-purple));
  box-shadow: 0 2px 10px rgba(0, 217, 255, 0.3);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.theme-btn.is-dark .theme-thumb {
  transform: translateX(100%);
}

.theme-option {
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  transition: color 0.3s ease;
}

.theme-option.active {
  color: #ffffff;
}
</style>
