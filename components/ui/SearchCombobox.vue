<template>
  <div class="sc-wrap" ref="wrapRef">
    <!-- Input row -->
    <div
      class="sc-input-row"
      :class="{
        'sc-input-focused': isOpen,
        'sc-input-error': error,
        'sc-input-disabled': disabled,
      }"
      @click="openDropdown"
    >
      <!-- Search icon prefix -->
      <span class="sc-prefix">
        <svg height="15" width="15" viewBox="0 0 16 16" fill="currentColor">
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M1.5 6.5C1.5 3.73858 3.73858 1.5 6.5 1.5C9.26142 1.5 11.5 3.73858 11.5 6.5C11.5 9.26142 9.26142 11.5 6.5 11.5C3.73858 11.5 1.5 9.26142 1.5 6.5ZM6.5 0C2.91015 0 0 2.91015 0 6.5C0 10.0899 2.91015 13 6.5 13C8.02469 13 9.42677 12.475 10.5353 11.596L13.9697 15.0303L14.5 15.5607L15.5607 14.5L15.0303 13.9697L11.596 10.5353C12.475 9.42677 13 8.02469 13 6.5C13 2.91015 10.0899 0 6.5 0Z"
          />
        </svg>
      </span>

      <!-- Text input -->
      <input
        ref="inputRef"
        v-model="inputValue"
        type="text"
        class="sc-input"
        :placeholder="placeholder"
        :disabled="disabled"
        autocomplete="off"
        @focus="onFocus"
        @blur="onBlur"
        @input="onInput"
      />

      <!-- Clear button (when value is selected/typed) -->
      <button
        v-if="inputValue"
        type="button"
        class="sc-suffix-btn"
        tabindex="-1"
        @mousedown.prevent="clearSelection"
      >
        <svg height="15" width="15" viewBox="0 0 16 16" fill="currentColor">
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M12.4697 13.5303L13 14.0607L14.0607 13L13.5303 12.4697L9.06065 7.99999L13.5303 3.53032L14.0607 2.99999L13 1.93933L12.4697 2.46966L7.99999 6.93933L3.53032 2.46966L2.99999 1.93933L1.93933 2.99999L2.46966 3.53032L6.93933 7.99999L2.46966 12.4697L1.93933 13L2.99999 14.0607L3.53032 13.5303L7.99999 9.06065L12.4697 13.5303Z"
          />
        </svg>
      </button>

      <!-- Chevron arrow (when nothing typed) -->
      <span v-else class="sc-suffix-arrow" :class="{ 'sc-arrow-open': isOpen }">
        <svg height="15" width="15" viewBox="0 0 16 16" fill="currentColor">
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M14.0607 5.49999L13.5303 6.03032L8.7071 10.8535C8.31658 11.2441 7.68341 11.2441 7.29289 10.8535L2.46966 6.03032L1.93933 5.49999L2.99999 4.43933L3.53032 4.96966L7.99999 9.43933L12.4697 4.96966L13 4.43933L14.0607 5.49999Z"
          />
        </svg>
      </span>
    </div>

    <!-- Dropdown list -->
    <Transition name="sc-fade">
      <div v-if="isOpen" class="sc-list" ref="listRef">
        <template v-if="filteredOptions.length > 0">
          <div
            v-for="option in filteredOptions"
            :key="option.value"
            class="sc-option"
            :class="{ 'sc-option-selected': option.value === selectedValue }"
            @mousedown.prevent="selectOption(option)"
          >
            <span class="sc-option-label">{{ option.label }}</span>
            <span v-if="option.value === selectedValue" class="sc-check">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 12.6111L8.92308 17.5L20 6.5"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
          </div>
        </template>
        <div v-else class="sc-empty">
          {{ emptyMessage }}
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
interface Option {
  value: string;
  label: string;
}

const props = withDefaults(
  defineProps<{
    options: Option[];
    modelValue?: string;
    placeholder?: string;
    disabled?: boolean;
    error?: boolean;
    emptyMessage?: string;
  }>(),
  {
    placeholder: "Search...",
    disabled: false,
    error: false,
    emptyMessage: "No results found",
    modelValue: "",
  }
);

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
  (e: "change", value: string): void;
}>();

const isOpen = ref(false);
const inputValue = ref("");
const selectedValue = ref(props.modelValue || "");
const wrapRef = ref<HTMLElement | null>(null);
const inputRef = ref<HTMLInputElement | null>(null);
const listRef = ref<HTMLElement | null>(null);

// Sync displayed label when modelValue or options change
watch(
  [() => props.modelValue, () => props.options],
  () => {
    selectedValue.value = props.modelValue || "";
    const match = props.options.find((o) => o.value === props.modelValue);
    inputValue.value = match ? match.label : "";
  },
  { immediate: true }
);

const filteredOptions = computed(() => {
  if (!inputValue.value.trim()) return props.options;
  const q = inputValue.value.toLowerCase();
  return props.options.filter((o) => o.label.toLowerCase().includes(q));
});

function openDropdown() {
  if (props.disabled) return;
  isOpen.value = true;
  nextTick(() => inputRef.value?.focus());
}

function onFocus() {
  if (props.disabled) return;
  isOpen.value = true;
}

function onBlur() {
  // Slight delay so mousedown on options fires first
  setTimeout(() => {
    isOpen.value = false;
    // Restore label if we have a selected value
    const match = props.options.find((o) => o.value === selectedValue.value);
    if (match) {
      inputValue.value = match.label;
    } else if (!selectedValue.value) {
      inputValue.value = "";
    }
  }, 150);
}

function onInput() {
  isOpen.value = true;
  // If the user clears the text while a value was selected, unselect
  if (!inputValue.value && selectedValue.value) {
    selectedValue.value = "";
    emit("update:modelValue", "");
    emit("change", "");
  }
}

function selectOption(option: Option) {
  selectedValue.value = option.value;
  inputValue.value = option.label;
  isOpen.value = false;
  emit("update:modelValue", option.value);
  emit("change", option.value);
}

function clearSelection() {
  selectedValue.value = "";
  inputValue.value = "";
  isOpen.value = false;
  emit("update:modelValue", "");
  emit("change", "");
  nextTick(() => inputRef.value?.focus());
}

// Close on outside click
function onClickOutside(e: MouseEvent) {
  if (wrapRef.value && !wrapRef.value.contains(e.target as Node)) {
    isOpen.value = false;
    const match = props.options.find((o) => o.value === selectedValue.value);
    if (match) inputValue.value = match.label;
  }
}

onMounted(() => document.addEventListener("mousedown", onClickOutside));
onUnmounted(() => document.removeEventListener("mousedown", onClickOutside));
</script>

<style scoped>
.sc-wrap {
  position: relative;
  width: 100%;
  font-family: "Lato", sans-serif;
}

/* ── Input row ─────────────────────────────────────────── */
.sc-input-row {
  display: flex;
  align-items: center;
  height: 44px;
  background: #fff;
  border: 1.5px solid #dde0e6;
  border-radius: 10px;
  transition: border-color 0.18s, box-shadow 0.18s;
  cursor: text;
  overflow: hidden;
}

.sc-input-row:hover:not(.sc-input-disabled) {
  border-color: #b0bad0;
}

.sc-input-focused {
  border-color: #113768 !important;
  box-shadow: 0 0 0 3px rgba(17, 55, 104, 0.12);
}

.sc-input-error {
  border-color: #dc3545 !important;
  box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.12);
}

.sc-input-disabled {
  background: #f8f9fa;
  cursor: not-allowed;
}

/* ── Prefix icon ───────────────────────────────────────── */
.sc-prefix {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 10px 0 13px;
  color: #9aa3b2;
  pointer-events: none;
}

.sc-input-focused .sc-prefix {
  color: #113768;
}

/* ── Text input ────────────────────────────────────────── */
.sc-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  font-family: "Lato", sans-serif;
  color: #222;
  padding: 0;
  min-width: 0;
}

.sc-input::placeholder {
  color: #aab0be;
}

.sc-input:disabled {
  cursor: not-allowed;
  color: #999;
}

/* ── Suffix: clear button & chevron ───────────────────── */
.sc-suffix-btn {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 100%;
  background: none;
  border: none;
  color: #9aa3b2;
  cursor: pointer;
  transition: color 0.15s;
  padding: 0;
}

.sc-suffix-btn:hover {
  color: #cc2222;
}

.sc-suffix-arrow {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 100%;
  color: #9aa3b2;
  pointer-events: none;
  transition: transform 0.2s ease;
}

.sc-arrow-open {
  transform: rotate(180deg);
}

/* ── Dropdown list ─────────────────────────────────────── */
.sc-list {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  background: #fff;
  border: 1.5px solid #e0e4ed;
  border-radius: 12px;
  max-height: 220px;
  overflow-y: auto;
  z-index: 200;
  box-shadow: 0 4px 20px rgba(17, 55, 104, 0.13), 0 1px 4px rgba(0,0,0,0.06);
  padding: 6px;
}

/* ── Option ────────────────────────────────────────────── */
.sc-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  font-size: 14px;
  color: #222;
  cursor: pointer;
  border-radius: 8px;
  transition: background 0.12s;
}

.sc-option:hover {
  background: #f0f4ff;
  color: #113768;
}

.sc-option-selected {
  background: #f0f4ff;
  color: #113768;
  font-weight: 600;
}

.sc-option-label {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sc-check {
  flex-shrink: 0;
  color: #113768;
  display: flex;
  align-items: center;
}

/* ── Empty state ───────────────────────────────────────── */
.sc-empty {
  padding: 14px 12px;
  font-size: 13px;
  color: #aaa;
  text-align: center;
}

/* ── Transition ────────────────────────────────────────── */
.sc-fade-enter-active,
.sc-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.sc-fade-enter-from,
.sc-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
