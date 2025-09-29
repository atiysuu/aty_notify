<script setup>
import { computed } from 'vue'

const props = defineProps({
  alert: {
    type: Object,
    required: true
  },
  settings: {
    type: Object,
    required: false
  }
})

// HEX → "r,g,b"
const hexToRgb = (hex) => {
  if (!hex) return '255,255,255'
  hex = hex.replace(/^#/, '')
  const bigint = parseInt(hex, 16)
  const r = (bigint >> 16) & 255
  const g = (bigint >> 8) & 255
  const b = bigint & 255
  return `${r},${g},${b}`
}

// Settings’ten gelen rengi reactive computed ile al
const alertColor = computed(() =>
  props.settings?.colors?.alert ? hexToRgb(props.settings.colors.alert) : '255,255,255'
)
</script>

<template>
  <div
    class="alert"
    :style="{
      borderColor: `rgba(${alertColor}, 0.2)`,
      background: `radial-gradient(58.57% 122.45% at 29.6% 100%, rgba(${alertColor}, 0.25) 0%, rgba(${alertColor}, 0) 100%), rgba(${alertColor}, 0.06)`
    }"
  >
    <div class="icon-wrapper" v-if="alert.icon">
      <i class="icon" :class="alert.icon" :style="{ color: `rgb(${alertColor})` }"></i>
    </div>

    <div class="title-wrapper">
      <div class="title">{{ alert.title }}</div>
      <div class="message">{{ alert.message }}</div>
    </div>
  </div>
</template>

<style scoped>
.alert {
  position: relative;
  width: 100%;
  padding: 1rem;
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 0.7rem;
  background: radial-gradient(
      58.57% 122.45% at 29.6% 100%,
      rgba(255, 255, 255, 0.25) 0%,
      rgba(255, 255, 255, 0) 100%
    ),
    rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  margin-bottom: 0.5rem;
  text-align: center;
}

.alert:last-child {
  margin-bottom: 0;
}

.icon-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
}

.icon {
  color: #fff;
  font-size: 1.8rem;
}

.title {
  font-weight: 600;
  font-size: 0.9rem;
  color: #ffffff;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  text-shadow: rgba(0, 0, 0, 0.01) 0 0 1px;
  margin-bottom: 0.2rem;
}

.message {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.75);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  text-shadow: rgba(0, 0, 0, 0.01) 0 0 1px;
}
</style>
