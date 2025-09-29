import { useMenuData } from '@/stores/data'

export default function () {
  const menuData = useMenuData()

  window.addEventListener('message', ({ data }) => {
    switch (data.action) {
      case 'addNotification':
        menuData.addNotification({
          title: data.title,
          message: data.message,
          duration: data.duration,
          icon: data.icon
        })
        break

      case 'addAlert':
        menuData.addAlert({
          title: data.title,
          message: data.message,
          duration: data.duration,
          icon: data.icon
        })
        break

      case 'setPopup':
        menuData.setPopup({
          title: data.title,
          message: data.message,
          icon: data.icon,
          confirmText: data.confirmText,
          cancelText: data.cancelText
        })
        break

      case 'openSettings':
        menuData.openSettings()
        break

      default:
        break
    }
  })
}
