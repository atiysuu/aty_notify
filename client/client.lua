local p = nil

RegisterNetEvent("aty_notify:client:addNotify", AddNotify)
RegisterNetEvent("aty_notify:client:addAlert", AddAlert)
RegisterNetEvent("aty_notify:client:setPopup", SetPopup)

function AddNotify(title, message, icon, duration)
    if not message then
        print("[aty_notify] " .. Locale['message_error_notification'])
        return false
    end

    local duration = duration or 5
    local title = title or Locale['notification_empty_title']

    SendNUIMessage({
        action = "addNotification",
        title = title,
        message = message,
        icon = icon,
        duration = duration
    })
end

function AddAlert(title, message, icon, duration)
    if not message then
        print("[aty_notify] " .. Locale['message_error_alert'])
        return false
    end

    local duration = duration or 5000
    local title = title or Locale['alert_empty_title']

    SendNUIMessage({
        action = "addAlert",
        title = title,
        message = message,
        icon = icon,
        duration = duration
    })
end

function SetPopup(title, message, icon, confirmText, cancelText)
    if not message then
        print("[aty_notify] " .. Locale['message_error_popup'])
        return false
    end

    SetNuiFocus(true, true)

    local title = title or Locale['popup_empty_title']
    local confirmText = confirmText or Locale['popup_empty_confirm']
    local cancelText = cancelText or Locale['popup_empty_cancel']

    SendNUIMessage({
        action = "setPopup",
        title = title,
        message = message,
        icon = icon,
        confirmText = confirmText,
        cancelText = cancelText,
    })

    p = p or promise.new()
    return Citizen.Await(p)
end

RegisterNUICallback('popUpAction', function(data, cb)
    if p then
        if data.action == "confirm" then
            p:resolve(true)
        else
            p:resolve(false)
        end

        p = nil
    end

    SetNuiFocus(false, false)
    cb('ok')
end)

RegisterNUICallback('close', function(data, cb)
    SetNuiFocus(false, false)
    cb('ok')
end)

RegisterCommand("settings", function()
    SetNuiFocus(true, true)
    SendNUIMessage({
        action = "openSettings"
    })
end)

RegisterCommand("notifyTest", function()
    AddNotify("Title", "Notification message goes here", 'fas fa-circle-info', 5)
    AddAlert("Title", "Notification message goes here", 'fas fa-circle-info', 5)
end)

RegisterCommand("popupTest", function()
    local resp = SetPopup("Title", "Notification message goes here", 'fas fa-circle-info', "Custom Accept", "Custom Close")
    print(resp)
end)

exports("AddNotify", AddNotify)
exports("AddAlert", AddAlert)
exports("SetPopup", SetPopup)