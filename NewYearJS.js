const days = document.getElementById("days")
const hours = document.getElementById("hours")
const minutes = document.getElementById("minutes")
const seconds = document.getElementById("seconds")
const newYearsDate = new Date("Jan 01 2026")

function calcTime(){
    const todaysDate = new Date()
    let timeToNewYear = newYearsDate - todaysDate
    days.textContent = Math.trunc(timeToNewYear / (1000 * 60 * 60 * 24))
    hours.textContent = Math.trunc(timeToNewYear / (1000 * 60 * 60) % 24)
    minutes.textContent = Math.trunc(timeToNewYear / (1000 * 60) % 60)
    seconds.textContent = Math.trunc(timeToNewYear / (1000) % 60)
}

setInterval(calcTime, 1000)