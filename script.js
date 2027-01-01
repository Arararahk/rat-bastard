const waterBowl = document.getElementById("water-bowl");

const water = document.getElementById("water");

const waterStatus = document.getElementById("water-status");

const waterFill = document.getElementById("water-fill");

const hungerFill = document.getElementById("hunger-fill");

const hungerStatus = document.getElementById("hunger-status");

const feedButton = document.getElementById("feed-rat");

const refillButton = document.getElementById("refill-water");

const rat = document.getElementById("rat");

const noteButton = document.getElementById("note-button");

const secretNote = document.getElementById("secret-note");

const closeNote = document.getElementById("close-note");

let waterLevel = 8;

let hungerLevel = 100;

waterBowl.addEventListener("click", function() {
    if (waterLevel > 0) {
        waterLevel = waterLevel - 4;
        waterFill.style.width = (waterLevel / 8 * 100) + "%";
        water.style.height = waterLevel + "px";
        waterStatus.textContent = "Water: " + waterLevel + "/8";
    }
});

refillButton.addEventListener("click", function() {
    waterLevel = 8;
    water.style.height = waterLevel + "px";
    waterStatus.textContent = "Water: " + waterLevel + "/8";
    waterFill.style.width = (waterLevel / 8 * 100) + "%";
});

setInterval(function() {
    if (hungerLevel > 0) {
        hungerLevel = hungerLevel - 4;

        hungerFill.style.width = hungerLevel + "%";
        hungerStatus.textContent = "Hunger: " + hungerLevel + "%";
    }
}, 5000);

feedButton.addEventListener("click", function() {
    hungerLevel = 100;

    hungerFill.style.width = hungerLevel + "%";
    hungerStatus.textContent = "Hunger: " + hungerLevel + "%";
});


rat.addEventListener("click", function() {
    rat.classList.add("petted");

    setTimeout(function() {
        rat.classList.remove("petted");
    }, 1000);
});

noteButton.addEventListener("click", function() {
    secretNote.style.display = "block";
});

closeNote.addEventListener("click", function() {
    secretNote.style.display = "none";
});