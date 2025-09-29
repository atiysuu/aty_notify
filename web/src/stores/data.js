import { fetchNui } from '@/utils'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMenuData = defineStore('menuData', {
  state: () => {
    return {
      notifications: [],
      alerts: [],
      settingsOpen: false,
      editMode: false,
      settings: JSON.parse(localStorage.getItem('aty_notify_settings')) || {
        colors: {
          notification: '#FFFFFF',
          alert: '#FFFFFF',
          popup: '#FFFFFF'
        },
        positions: {
          notification: { x: 50, y: 20 },
          alert: { x: window.innerWidth / 2, y: 20 }
        }
      },
      popUp: {
        title: '',
        message: '',
        icon: '',
        confirmText: '',
        cancelText: ''
      }
    }
  },

  actions: {
    addNotification(notification) {
      const totalSeconds = Number(notification.duration ?? 5)
      notification.id = Math.random().toString(36).substring(2, 9)

      notification.totalMs = totalSeconds * 1000
      notification.startedAt = performance.now()
      notification.progress = ref(0) // 0..1 arası

      const step = (now) => {
        const elapsed = now - notification.startedAt
        notification.progress.value = Math.min(elapsed / notification.totalMs, 1)

        if (notification.progress.value >= 1) {
          if (notification._raf) cancelAnimationFrame(notification._raf)
          this.notifications = this.notifications.filter((n) => n.id !== notification.id)
        } else {
          notification._raf = requestAnimationFrame(step)
        }
      }

      // başlat
      notification._raf = requestAnimationFrame(step)
      this.notifications.push(notification)
    },

    addAlert(alert) {
      alert.id = Math.random().toString(36).substring(2, 9)
      this.alerts.push(alert)

      setTimeout(
        () => {
          this.alerts = this.alerts.filter((a) => a.id !== alert.id)
        },
        alert.duration * 1000 ?? 5000
      )
    },

    setPopup(popup) {
      this.popUp = popup
    },

    closeSettings() {
      this.settingsOpen = false
      fetchNui('close')
    },

    openSettings() {
      this.settingsOpen = true
    },

    resetPopUp() {
      this.popUp = {
        title: '',
        message: '',
        icon: '',
        confirmText: '',
        cancelText: ''
      }
    },

    updateColor(type, color) {
      if (type === 'notification') {
        this.settings.colors.notification = color
      } else if (type === 'alert') {
        this.settings.colors.alert = color
      } else if (type === 'popup') {
        this.settings.colors.popup = color
      }

      localStorage.setItem('aty_notify_settings', JSON.stringify(this.settings))
    },

    resetSettings() {
      this.settings = {
        colors: {
          notification: '#FFFFFF',
          alert: '#FFFFFF',
          popup: '#FFFFFF'
        },
        positions: {
          notification: { x: 20, y: 20 },
          alert: { x: 860, y: 20 }
        }
      }

      localStorage.setItem('aty_notify_settings', JSON.stringify(this.settings))
    },

    toggleEditMode(mode) {
      this.editMode = mode

      if (mode) {
        this.addNotification({
          title: 'Edit Mode',
          message: 'Edit mode activated',
          icon: 'fas fa-edit',
          duration: 1200
        })

        this.addAlert({
          title: 'Edit Mode',
          message: 'You are now in edit mode',
          icon: 'fas fa-edit',
          duration: 1200
        })

        this.popUp = {
          title: 'Edit Mode',
          message: 'You are now in edit mode',
          icon: 'fas fa-edit',
          confirmText: 'Okay',
          cancelText: 'Close'
        }
      } else {
        this.notifications = this.notifications.filter((n) => n.title !== 'Edit Mode')
        this.alerts = this.alerts.filter((a) => a.title !== 'Edit Mode')
        this.resetPopUp()
      }
    },

    updatePosition(type, data) {
      if (type === 'notification') {
        this.settings.positions.notification = { x: data.x, y: data.y }
      } else if (type === 'alert') {
        this.settings.positions.alert = { x: data.x, y: data.y }
      }

      localStorage.setItem('aty_notify_settings', JSON.stringify(this.settings))
    }
  }
})
