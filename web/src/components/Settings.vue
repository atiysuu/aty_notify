<script setup>
import { useMenuData } from '@/stores/data'
import { storeToRefs } from 'pinia'

const menuData = useMenuData()
const { settings, settingsOpen, editMode } = storeToRefs(menuData)

let colorInput = null

function createColorInput(color, callback) {
  if (colorInput) {
    document.body.removeChild(colorInput)
    colorInput = null
  }

  colorInput = document.createElement('input')
  colorInput.type = 'color'
  colorInput.value = color
  colorInput.style.position = 'absolute'

  let elementX = event.target.getBoundingClientRect().left
  let elementY = event.target.getBoundingClientRect().top

  colorInput.style.left = elementX + 'px'
  colorInput.style.top = elementY + 'px'

  colorInput.addEventListener('input', (e) => {
    callback(e.target.value)
  })

  document.body.appendChild(colorInput)

  setTimeout(() => {
    colorInput.click()
  }, 100)

  window.addEventListener('mousedown', removeColorInput)
}

const removeColorInput = (e) => {
  console.log(e.target, colorInput)

  if (e.target !== colorInput) {
    document.body.removeChild(colorInput)
    colorInput = null
    window.removeEventListener('mousedown', removeColorInput)
  }
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (colorInput) {
      document.body.removeChild(colorInput)
      colorInput = null
      window.removeEventListener('mousedown', removeColorInput)
    }

    menuData.closeSettings()
  }
})
</script>

<template>
  <div class="settings-wrapper" v-if="settingsOpen">
    <div class="settings" :style="{ left: editMode ? '11%' : '50%' }">
      <div class="header">
        <div class="icon">
          <svg
            width="17"
            height="17"
            viewBox="0 0 17 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M7.13116 0.000198201H9.83868C10.2466 -0.00587306 10.6461 0.127695 10.9678 0.379045C11.292 0.634037 11.5166 0.992241 11.5992 1.39537L11.8359 2.5307C11.9387 2.58574 12.0399 2.64241 12.1395 2.70069L13.2868 2.32428C13.5229 2.24809 13.7721 2.22159 14.0189 2.24646C14.2657 2.27133 14.5046 2.34702 14.7207 2.46877C14.9878 2.61934 15.2125 2.83548 15.3691 3.10018L16.735 5.35383C16.9558 5.70304 17.0429 6.12033 16.9802 6.52872C16.9175 6.93711 16.7092 7.30904 16.3938 7.57591H16.3914L15.4905 8.34453V8.65781L16.3805 9.45072C16.6898 9.71323 16.8958 10.0771 16.9618 10.4774C17.0279 10.8777 16.9496 11.2884 16.7411 11.6364L15.4176 13.8949V13.8973C15.2602 14.1608 15.0369 14.379 14.7698 14.5303C14.5027 14.6816 14.2009 14.761 13.8939 14.7606C13.704 14.7617 13.5152 14.733 13.3342 14.6756L13.3281 14.6732L12.1905 14.298C12.0893 14.3579 11.9865 14.415 11.8821 14.4692L11.6465 15.6033C11.5634 16.0067 11.3396 16.3673 11.0152 16.6209C10.6926 16.8733 10.2931 17.007 9.88361 16.9997H7.15423C6.74557 17.0065 6.34699 16.8727 6.02508 16.6209C5.70088 16.3676 5.47714 16.0074 5.39373 15.6045L5.15697 14.468C5.05446 14.4138 4.95325 14.3571 4.85344 14.298L3.70608 14.6744C3.47004 14.7506 3.22079 14.7771 2.97401 14.7522C2.72723 14.7274 2.48828 14.6517 2.27218 14.5299C2.00471 14.3807 1.78113 14.1638 1.62383 13.9009L0.256715 11.6424C0.044734 11.3003 -0.0399373 10.8944 0.0175701 10.496C0.0750776 10.0977 0.271087 9.73228 0.571176 9.46407L1.47814 8.32025L0.612457 7.5492C0.302748 7.2864 0.096557 6.92204 0.0307219 6.5212C-0.0351132 6.12037 0.0436971 5.70919 0.253072 5.36112L0.255501 5.35869L1.62383 3.10018C1.77903 2.8391 1.99912 2.62262 2.26272 2.47177C2.52632 2.32091 2.82445 2.24082 3.12815 2.23928C3.31108 2.22956 3.49158 2.24697 3.66965 2.29149L3.69637 2.29878L4.83158 2.69826C4.93114 2.63998 5.03232 2.58413 5.13512 2.5307L5.37066 1.39659C5.4538 0.993264 5.67757 0.632621 6.00201 0.379045C6.32254 0.127695 6.72321 -0.00587306 7.13116 0.000198201ZM8.49949 6.07145C7.85547 6.07145 7.23783 6.32731 6.78244 6.78275C6.32705 7.23818 6.07122 7.85588 6.07122 8.49996C6.07122 9.14404 6.32705 9.76173 6.78244 10.2172C7.23783 10.6726 7.85547 10.9285 8.49949 10.9285C9.14351 10.9285 9.76115 10.6726 10.2165 10.2172C10.6719 9.76173 10.9278 9.14404 10.9278 8.49996C10.9278 7.85588 10.6719 7.23818 10.2165 6.78275C9.76115 6.32731 9.14351 6.07145 8.49949 6.07145ZM4.85708 8.49996C4.85708 7.53384 5.24083 6.60729 5.92392 5.92414C6.607 5.24099 7.53346 4.8572 8.49949 4.8572C9.46552 4.8572 10.392 5.24099 11.0751 5.92414C11.7581 6.60729 12.1419 7.53384 12.1419 8.49996C12.1419 9.46608 11.7581 10.3926 11.0751 11.0758C10.392 11.7589 9.46552 12.1427 8.49949 12.1427C7.53346 12.1427 6.607 11.7589 5.92392 11.0758C5.24083 10.3926 4.85708 9.46608 4.85708 8.49996Z"
              fill="white"
            />
          </svg>
        </div>

        <div class="title-wrapper">
          <div class="title">Settings</div>
          <div class="subtitle">Notification settings</div>
        </div>
      </div>

      <div class="setting-box">
        <div class="setting-title">Colors</div>

        <div class="color-box">
          <div
            class="color-item"
            @click="
              createColorInput(settings.colors.notification, (color) => {
                menuData.updateColor('notification', color)
              })
            "
            :style="{ backgroundColor: settings.colors.notification }"
          ></div>

          <div class="color-title-wrapper">
            <div class="color-title">Notification Color</div>
            <div class="color-subtitle">Change notification color.</div>
          </div>
        </div>

        <div class="color-box">
          <div
            class="color-item"
            @click="
              createColorInput(settings.colors.alert, (color) => {
                menuData.updateColor('alert', color)
              })
            "
            :style="{ backgroundColor: settings.colors.alert }"
          ></div>

          <div class="color-title-wrapper">
            <div class="color-title">Alert Color</div>
            <div class="color-subtitle">Change alert color.</div>
          </div>
        </div>

        <div class="color-box">
          <div
            class="color-item"
            @click="
              createColorInput(settings.colors.popup, (color) => {
                menuData.updateColor('popup', color)
              })
            "
            :style="{ backgroundColor: settings.colors.popup }"
          ></div>

          <div class="color-title-wrapper">
            <div class="color-title">Popup Color</div>
            <div class="color-subtitle">Change popup color.</div>
          </div>
        </div>
      </div>

      <div class="setting-box">
        <div class="setting-title">Buttons</div>

        <div class="buttons-wrapper">
          <div class="btn" @click="menuData.toggleEditMode(!editMode)">
            <div class="icon">
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.555556 10C0.398148 10 0.266296 9.94667 0.16 9.84C0.0537038 9.73333 0.00037037 9.60148 0 9.44444V8.09722C0 7.94907 0.0277778 7.80778 0.0833334 7.67333C0.138889 7.53889 0.217593 7.42093 0.319444 7.31944L7.33333 0.319444C7.44445 0.217593 7.56722 0.138889 7.70167 0.0833334C7.83611 0.0277778 7.97722 0 8.125 0C8.27278 0 8.4163 0.0277778 8.55556 0.0833334C8.69482 0.138889 8.81519 0.222222 8.91667 0.333333L9.68056 1.11111C9.79167 1.21296 9.87259 1.33333 9.92333 1.47222C9.97407 1.61111 9.99963 1.75 10 1.88889C10 2.03704 9.97444 2.17833 9.92333 2.31278C9.87222 2.44722 9.7913 2.56981 9.68056 2.68056L2.68056 9.68056C2.5787 9.78241 2.46056 9.86111 2.32611 9.91667C2.19167 9.97222 2.05056 10 1.90278 10H0.555556ZM8.11111 2.66667L8.88889 1.88889L8.11111 1.11111L7.33333 1.88889L8.11111 2.66667Z"
                  fill="white"
                />
              </svg>
            </div>
            <div class="text">{{ editMode ? 'Stop Editing' : 'Edit' }}</div>
          </div>
          <div class="btn" @click="menuData.resetSettings()">
            <div class="icon">
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 5C10 7.7615 7.7615 10 5 10C2.2385 10 0 7.7615 0 5C0 2.2385 2.2385 0 5 0V1C4.04227 1.00011 3.11636 1.34385 2.39058 1.96874C1.66479 2.59364 1.18731 3.4582 1.04491 4.40529C0.90252 5.35238 1.10467 6.31912 1.61461 7.12981C2.12456 7.94049 2.90845 8.5413 3.82381 8.82302C4.73917 9.10475 5.72524 9.0487 6.60277 8.66505C7.48031 8.2814 8.19106 7.59563 8.60585 6.73238C9.02064 5.86912 9.11193 4.8857 8.86312 3.96085C8.61431 3.036 8.04193 2.23112 7.25 1.6925V3H6.25V0H9.25V1H8C8.62127 1.46547 9.12549 2.06933 9.47266 2.76367C9.81983 3.45801 10.0004 4.22371 10 5Z"
                  fill="#FF5151"
                />
              </svg>
            </div>
            <div class="text">Reset</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.settings-wrapper {
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  z-index: 100;
  display: flex;
  justify-content: center;
  align-items: center;
}

.settings {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 20vw;
  height: fit-content;
  padding: 1.5rem;
  flex-direction: column;
  display: inline-flex;
  background: radial-gradient(
      58.57% 122.45% at 29.6% 100%,
      rgba(255, 255, 255, 0.25) 0%,
      rgba(255, 255, 255, 0) 100%
    ),
    rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  transition: left 0.3s ease;
}

.header {
  width: 100%;
  height: 2.5rem;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 1rem;
  display: flex;
}

.icon {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  aspect-ratio: 1/1;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 5px;
}

.title-wrapper {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
}

.title {
  font-weight: 600;
  font-size: 1.1rem;
  color: #ffffff;
}

.subtitle {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.5);
}

.setting-box {
  width: 100%;
  height: fit-content;
  flex-direction: column;
  display: inline-flex;
  margin-bottom: 1rem;
}

.setting-box:last-child {
  margin-bottom: 0;
}

.setting-title {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  padding: 0.5rem 0.8rem;
  font-weight: 500;
  font-size: 0.8rem;
  color: #ffffff;
}

.color-box {
  width: 100%;
  height: 2rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 0.7rem;
}

.color-item {
  width: 2rem;
  height: 2rem;
  border-radius: 4px;
}

.color-title-wrapper {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  flex-grow: 1;
}

.color-title {
  font-weight: 500;
  font-size: 0.9rem;
  color: #ffffff;
}

.color-subtitle {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.5);
}

.buttons-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.7rem;
}

.btn {
  padding: 0.6rem 0.8rem;
  background: rgba(255, 255, 255, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 5px;
  font-size: 0.8rem;
  color: #fff;
  cursor: pointer;
  user-select: none;
  width: calc(50% - 0.25rem);
  text-align: center;
  position: relative;
}

.btn .icon {
  position: absolute;
  left: 0.5rem;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
  background: none;
  height: 1rem;
  aspect-ratio: 1/1;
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
