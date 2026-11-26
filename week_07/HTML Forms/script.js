//Variables
const names = ["John Doe", "Jane Doe", "Montgomery", "Mr Kitty", "Admiral", "Sweetie", "Princess", "Tiny"]
const stages = ["Miniscule", "Very Little", "Just Small", "Growing and Curious", "Learning Quickly", "Full of Wisdom", "Very Old", "Ancient"]


const petName = document.getElementById("PetName");
const petColour = document.getElementById("PetColour");

const noAcc = document.getElementById("None");
const hatAcc = document.getElementById("Hat");
const flowerAcc = document.getElementById("Flower");
const crownAcc = document.getElementById("Crown");

const petDiv = document.getElementById("pet");

//Functions
function randomPlaceholder() {
    let randName = names[Math.floor(Math.random() * names.length)];
    document.getElementById("PetName").placeholder = randName;
}

function petTimer() {
    let seconds = 0;
    let minutes = 0;
    let hours = 0;

    let time;

    setInterval(function () {
        seconds++;

        if (seconds >= 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes >= 60) {
            minutes = 0;
            hours ++;
        }

        if (hours == 0) {
            if (minutes == 0) {
                time = seconds + " second(s)";
            } else {
                time = minutes + " minute(s) " + seconds + " second(s)";
            }
        } else {
            time = hours + " hour(s) " + minutes + " minute(s) " + seconds + " second(s)";
        }

        checkStage(minutes, hours);

        document.getElementById("age").textContent = time;
    }, 1000);
}

function checkStage(minutes, hours) {
    let stage;

    if (hours == 0) {
        if (minutes == 0) {
            stage = 0;
        } else if (1 <= minutes && minutes < 3) {
            stage = 1;
        } else if (3 <= minutes && minutes < 5) {
            stage = 2;
        } else if (5 <= minutes && minutes < 10) {
            stage = 3;
        } else if (10 <= minutes && minutes < 20) {
            stage = 4;
        } else if (20 <= minutes && minutes < 40) {
            stage = 5;
        } else if (40 <= minutes && minutes < 60) {
            stage = 6;
        }
    } else {
        stage = 7;
    }

    document.getElementById("stage").textContent = stages[stage];
}

function blink() { 
    document.getElementById("face").textContent = "=(─ ⌄ ─)=";
    setTimeout(function() {
        document.getElementById("face").textContent = "=(● ⌄ ●)=";
    }, 500);
}

function movePet() {
    let pos = parseInt(petDiv.style.left, 10);

    if (pos == 160) {
        num = -5;
        petDiv.classList.remove("backwards");
    } else if (pos == -160) {
        num = 5;
        petDiv.classList.add("backwards");
    }

    petDiv.style.left = (pos+num)+'px';
}

function changeAccessory(event) {
    document.getElementById("accessory").textContent = event.target.value;
}

//Events & Timing
document.addEventListener("load", randomPlaceholder());

document.addEventListener("load", petTimer());

petName.addEventListener("input", function()
{
    document.getElementById("name").textContent = petName.value;
});

petColour.addEventListener("input", function()
{
    document.getElementById("pet").style.color = petColour.value;
});

noAcc.addEventListener("click", changeAccessory);
hatAcc.addEventListener("click", changeAccessory);
flowerAcc.addEventListener("click", changeAccessory);
crownAcc.addEventListener("click", changeAccessory);


setInterval(blink, 10000);

let num = -5;
setInterval(movePet, 1000);








