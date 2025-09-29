<script setup>
import Notifications from './components/Notifications.vue'
import Alerts from './components/Alerts.vue'
import Popup from './components/Popup.vue'
import Settings from './components/Settings.vue'

import nuiEvents from './utils/nui-events'
import { onMounted } from 'vue'

onMounted(() => {
  nuiEvents()
})
</script>

<template>
  <Notifications />
  <Alerts />
  <Popup />
  <Settings />
</template>

<style scoped></style>
