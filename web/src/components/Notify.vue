<script setup>
import { computed } from 'vue'

const props = defineProps({
  notification: { type: Object, required: true },
  settings: { type: Object, required: false }
})

const hexToRgb = (hex) => {
  hex = hex.replace(/^#/, '')
  let bigint = parseInt(hex, 16)
  let r = (bigint >> 16) & 255
  let g = (bigint >> 8) & 255
  let b = bigint & 255
  return `${r},${g},${b}` // string döndürüyoruz
}

const notificationColor = computed(() =>
  props.settings?.colors?.notification
    ? hexToRgb(props.settings.colors.notification)
    : '255,255,255'
)

const convertValue = (value, oldMin, oldMax, newMin, newMax) => {
  const oldRange = oldMax - oldMin
  const newRange = newMax - newMin
  return ((value - oldMin) * newRange) / oldRange + newMin
}
</script>

<template>
  <div
    class="notify"
    :style="{
      borderColor: `rgba(${notificationColor}, 0.2)`,
      background: `radial-gradient(58.57% 122.45% at 29.6% 100%, rgba(${notificationColor}, 0.25) 0%, rgba(${notificationColor}, 0) 100%), rgba(${notificationColor}, 0.06)`
    }"
  >
    <div
      class="icon-wrapper"
      v-if="notification.icon"
      :style="{
        borderColor: `rgba(${notificationColor}, 0.15)`,
        background: `rgba(${notificationColor}, 0.15)`
      }"
    >
      <i
        class="icon"
        :class="notification.icon"
        :style="{ color: `rgb(${notificationColor}) !important` }"
      >
      </i>
    </div>

    <div class="title-wrapper">
      <div class="title">{{ notification.title }}</div>
      <div class="message">{{ notification.message }}</div>
    </div>

    <div class="time-wrapper">
      <svg>
        <circle
          r="0.5rem"
          cx="1rem"
          cy="1rem"
          :style="{
            strokeDashoffset: convertValue(notification.progress + 0.1, 1, 0, 3.2, 0) + 'rem',
            stroke: settings.colors.notification || '#fff'
          }"
        />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.notify {
  position: relative;
  width: 100%;
  height: 4.25rem;
  padding: 0.7rem;
  display: inline-flex;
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
}

.notify:last-child {
  margin-bottom: 0;
}

.icon-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  aspect-ratio: 1/1;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 5px;
}

.icon {
  color: #fff;
  font-size: 1.2rem;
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

.time-wrapper {
  position: absolute;
  top: 5%;
  right: 5%;
  width: 1rem;
  height: 1rem;
  fill: none;
  stroke: rgba(255, 255, 255, 0.5);
  stroke-width: 0.2rem;
  stroke-dasharray: 3.2rem;
}

circle {
  transition: stroke-dashoffset 1s linear;
}
</style>
