<script setup>
import Alert from './Alert.vue'

import { useMenuData } from '@/stores/data'
import { storeToRefs } from 'pinia'
import { watch } from 'vue'

const menuData = useMenuData()
const { alerts, settings, editMode } = storeToRefs(menuData)

window.addEventListener('keydown', (e) => {
  if (e.key === 'e') {
    menuData.addAlert({
      title: 'Test Notification',
      message: 'This is a test notification message.',
      icon: 'fas fa-info-circle',
      duration: 10 // duration in seconds
    })

    menuData.addNotification({
      title: 'Test Notification',
      message: 'This is a test notification message.',
      icon: 'fas fa-info-circle',
      duration: 10 // duration in seconds
    })
  }
})

watch(editMode, (newVal) => {
  let alertsDiv = document.querySelector('.alerts')
  if (!alertsDiv) return

  alertsDiv.addEventListener('mousedown', (e) => {
    if (!newVal) return

    let shiftX = e.clientX - alertsDiv.getBoundingClientRect().left
    let shiftY = e.clientY - alertsDiv.getBoundingClientRect().top

    function moveAt(pageX, pageY) {
      alertsDiv.style.left = pageX - shiftX + 'px'
      alertsDiv.style.top = pageY - shiftY + 'px'
    }

    function onMouseMove(e) {
      moveAt(e.pageX, e.pageY)
    }

    document.addEventListener('mousemove', onMouseMove)

    document.onmouseup = function () {
      document.removeEventListener('mousemove', onMouseMove)
      alertsDiv.onmouseup = null

      if (parseInt(alertsDiv.style.left) < 0) alertsDiv.style.left = '0px'
      if (parseInt(alertsDiv.style.top) < 0) alertsDiv.style.top = '0px'
      if (parseInt(alertsDiv.style.left) + alertsDiv.offsetWidth > window.innerWidth)
        alertsDiv.style.left = window.innerWidth - alertsDiv.offsetWidth + 'px'
      if (parseInt(alertsDiv.style.top) + alertsDiv.offsetHeight > window.innerHeight)
        alertsDiv.style.top = window.innerHeight - alertsDiv.offsetHeight + 'px'

      menuData.updatePosition('alert', {
        x: parseInt(alertsDiv.style.left),
        y: parseInt(alertsDiv.style.top)
      })
    }
  })
})
</script>

<template>
  <div
    class="alerts"
    :style="{
      top: settings.positions.alert.y + 'px',
      left: settings.positions.alert.x + 'px'
    }"
  >
    <TransitionGroup name="list">
      <template v-for="(alert, index) in alerts" :key="alert.id">
        <Alert :alert="alert" :settings="settings" />
      </template>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.alerts {
  width: 16.25rem;
  height: fit-content;
  position: absolute;
  z-index: 1000;
}

.list-move, /* apply transition to moving elements */
.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(-1rem);
}

/* ensure leaving items are taken out of layout flow so that moving
   animations can be calculated correctly. */
.list-leave-active {
  position: absolute;
}
</style>
