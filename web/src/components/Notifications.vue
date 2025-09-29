<script setup>
import Notify from './Notify.vue'

import { watch } from 'vue'
import { useMenuData } from '@/stores/data'
import { storeToRefs } from 'pinia'

const menuData = useMenuData()
const { notifications, settings, editMode } = storeToRefs(menuData)

watch(editMode, (newVal) => {
  let notifyDiv = document.querySelector('.notifications')
  if (!notifyDiv) return

  notifyDiv.addEventListener('mousedown', (e) => {
    if (!newVal) return

    let shiftX = e.clientX - notifyDiv.getBoundingClientRect().left
    let shiftY = e.clientY - notifyDiv.getBoundingClientRect().top

    function moveAt(pageX, pageY) {
      notifyDiv.style.left = pageX - shiftX + 'px'
      notifyDiv.style.top = pageY - shiftY + 'px'
    }

    function onMouseMove(e) {
      moveAt(e.pageX, e.pageY)
    }

    document.addEventListener('mousemove', onMouseMove)

    document.onmouseup = function () {
      document.removeEventListener('mousemove', onMouseMove)
      notifyDiv.onmouseup = null

      if (parseInt(notifyDiv.style.left) < 0) notifyDiv.style.left = '0px'
      if (parseInt(notifyDiv.style.top) < 0) notifyDiv.style.top = '0px'
      if (parseInt(notifyDiv.style.left) + notifyDiv.offsetWidth > window.innerWidth)
        notifyDiv.style.left = window.innerWidth - notifyDiv.offsetWidth + 'px'
      if (parseInt(notifyDiv.style.top) + notifyDiv.offsetHeight > window.innerHeight)
        notifyDiv.style.top = window.innerHeight - notifyDiv.offsetHeight + 'px'

      menuData.updatePosition('notification', {
        x: parseInt(alertsDiv.style.left),
        y: parseInt(alertsDiv.style.top)
      })
    }
  })
})
</script>

<template>
  <div
    class="notifications"
    :style="{
      top: settings.positions.notification.y + 'px',
      left: settings.positions.notification.x + 'px'
    }"
  >
    <TransitionGroup name="list">
      <template v-for="(notification, index) in notifications" :key="notification.id">
        <Notify :notification="notification" :settings="settings" />
      </template>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.notifications {
  width: 20rem;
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
  transform: translateX(-1rem);
}

/* ensure leaving items are taken out of layout flow so that moving
   animations can be calculated correctly. */
.list-leave-active {
  position: absolute;
}
</style>
