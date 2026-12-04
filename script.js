let information = document.getElementById(`information`)
let application = document.getElementById(`application`)
let applicationStatus = 'closed'
let eventsContainer = document.getElementById(`eventsContainer`)
let noEvents = document.getElementById(`noEvents`)
let moreInformation = document.getElementById(`moreInformation`)
let eligibilityText = document.getElementById(`eligibilityText`)
let currentEvents = []

function member() {
    information.style.display = `flex`
    scrollTo(0, document.body.scrollHeight / 3)
    showInformation(memberType)
    eventsContainer.innerHTML = ``
    if (currentEvents.length != 0) noEvents.style.display = `none`
    let eventLabels = []
    for (let currentEvent of currentEvents) {
        let eventName = document.createElement(`strong`)
        eventName.style.fontSize = `min(3vw, 4vh)`
        eventName.innerHTML = currentEvent.what
        eventLabels.push(eventName)
        let eventLocation = document.createElement(`label`)
        eventLocation.style.fontSize = `min(3vw, 4vh)`
        eventLocation.innerHTML = currentEvent.where
        eventLabels.push(eventLocation)
        let eventTime = document.createElement(`label`)
        eventTime.style.fontSize = `min(3vw, 4vh)`
        eventTime.innerHTML = currentEvent.when
        eventLabels.push(eventTime)
        if (memberType == 'member') {
            let eventRequirements = document.createElement(`label`)
            eventRequirements.style.fontSize = `min(3vw, 4vh)`
            eventRequirements.innerHTML = currentEvent.requirements
            eventLabels.push(eventRequirements)
        } eventLabels.forEach((eventLabel, i) => {
            eventsContainer.append(eventLabel)
            if (i < eventLabels.length - 1) eventsContainer.append(document.createElement(`br`))
        })
    }
}

function showInformation(memberType) {
    document.body.querySelectorAll(`*`).forEach((elem) => {
        if (elem.classList.contains(`member`)) {
            if (memberType == 'member') elem.style.display = `unset`
            else elem.style.display = 'none'
        } else if (elem.classList.contains(`nonmember`)) {
            if (memberType == 'member') elem.style.display = `none`
            else elem.style.display = 'unset'
        }
    });
    eligibilityText.textContent = eligibilityText.textContent.replaceAll(
        memberType == 'member' ? `Members` : 'You', memberType == 'member' ? `You` : 'Members')
}

updateApplicationStatus()