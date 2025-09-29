<script setup>
import { computed } from 'vue'
import { useMenuData } from '@/stores/data'
import { storeToRefs } from 'pinia'
import { fetchNui } from '@/utils'

const menuData = useMenuData()
const { popUp, editMode, settings } = storeToRefs(menuData)

const onConfirm = () => {
  if (editMode.value) {
    return
  }

  menuData.resetPopUp()
  fetchNui('popUpAction', { action: 'confirm' })
}

const onCancel = () => {
  if (editMode.value) {
    return
  }

  menuData.resetPopUp()
  fetchNui('popUpAction', { action: 'cancel' })
}

// HEX → "r,g,b" string
const hexToRgb = (hex) => {
  if (!hex) return '255,255,255'
  hex = hex.replace(/^#/, '')
  const bigint = parseInt(hex, 16)
  const r = (bigint >> 16) & 255
  const g = (bigint >> 8) & 255
  const b = bigint & 255
  return `${r},${g},${b}`
}

// Popup renklerini computed ile reaktif yap
const popUpColor = computed(() =>
  settings.value?.colors?.popup ? hexToRgb(settings.value.colors.popup) : '255,255,255'
)
</script>

<template>
  <div class="pop-up-wrapper" v-if="popUp.title || popUp.message">
    <div
      class="pop-up"
      :style="{
        borderColor: `rgba(${popUpColor}, 0.2)`,
        background: `radial-gradient(58.57% 122.45% at 29.6% 100%, rgba(${popUpColor}, 0.25) 0%, rgba(${popUpColor}, 0) 100%), rgba(${popUpColor}, 0.06)`
      }"
    >
      <div class="title-wrapper">
        <div class="icon" v-if="popUp.icon">
          <i :class="popUp.icon" :style="{ color: `rgb(${popUpColor})` }"></i>
        </div>
        <div class="title">{{ popUp.title }}</div>
      </div>

      <div class="message">{{ popUp.message }}</div>

      <div class="buttons-wrapper">
        <div
          class="btn"
          @click="onConfirm"
          :style="{
            background: `rgba(${popUpColor},0.25)`,
            borderColor: `rgba(${popUpColor},0.1)`,
            color: `rgb(${popUpColor})`
          }"
        >
          {{ popUp.confirmText }}
        </div>
        <div class="btn cancel-btn" @click="onCancel">{{ popUp.cancelText }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pop-up-wrapper {
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  z-index: 99;
  display: flex;
  justify-content: center;
  align-items: center;
}

.pop-up {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 16vw;
  height: fit-content;
  padding: 1rem;
  flex-direction: column;
  gap: 0.4rem;
  display: inline-flex;
  background: radial-gradient(
      58.57% 122.45% at 29.6% 100%,
      rgba(255, 255, 255, 0.25) 0%,
      rgba(255, 255, 255, 0) 100%
    ),
    rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px;
}

.title-wrapper {
  display: flex;
  gap: 0.7rem;
}

.icon {
  color: #fff;
  font-size: 1rem;
}

.title {
  font-weight: 600;
  font-size: 0.9rem;
  color: #ffffff;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  text-shadow: rgba(0, 0, 0, 0.01) 0 0 1px;
}

.message {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.75);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  text-shadow: rgba(0, 0, 0, 0.01) 0 0 1px;
  margin-bottom: 0.5rem;
}

.buttons-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
}

.btn {
  padding: 0.4rem 0.8rem;
  background: rgba(255, 255, 255, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 5px;
  font-size: 0.8rem;
  color: #fff;
  cursor: pointer;
  user-select: none;
  width: calc(50% - 0.25rem);
  text-align: center;
}

.btn:hover {
  background: rgba(255, 255, 255, 0.35);
}

.btn:last-child {
  background: rgba(255, 81, 81, 0.25);
  border: 1px solid rgba(255, 81, 81, 0.1);
  color: #ff5151;
}

.btn:last-child:hover {
  background: rgba(255, 81, 81, 0.35);
}
</style>
