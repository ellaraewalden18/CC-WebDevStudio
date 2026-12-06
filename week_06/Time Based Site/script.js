const titleText = ["good morning.", "GOOD AFTERNOON!", "Good Evning!", "ZZZZZZZZZZzzzzz..."];
const subtitleText = ["this is a site that changes energy over time.", "This is a website that changes energy over time!!!", "This is a website that changes in energy over the course of the day.", "ZZZZZZZZZZZZZZZzzzzzzzzzz....."];
const listTitleText = ["i am very tired, this means i have:", "I am FULL of energy, this means I have:", "I am calm as I wind down after a long day, therefore I have", "ZZZZZzzz..."];
const listItemsText = [
    ["low energy text", "a light sleepy colour scheme", "a simple blocky layout", "a slow typing speed"],
    ["VERY high energy text!", "A bright and active colour scheme!", "A LOUD layout!", "A FAST typing speed!"],
    ["Calm and polite text.", "A deep and relaxing colour scheme.", "A wavy, rounded layout.", "A regular typing speed."],
    ["ZZZZZzzz...", "ZZZZ...", "ZZZZZZZZZZZzzzzzzz.....", "ZZZZZzzzzzz......."]
];
const extraText = ["insert more text here, INSERT MORE TEXT HERE", "Insert more text here", "ZZZZZZZZZZzzzzzzzzzzzz......"];

const btnMorning = document.getElementById("btn-morning");
const btnAfternoon = document.getElementById("btn-afternoon");
const btnEvening = document.getElementById("btn-evening");
const btnNight = document.getElementById("btn-night");

//Temp Function for testing times - grabs container, removes all current classes, replaces with general container class + time class
function timeTest(btn) {
    let container = document.querySelector(".container");
    container.removeAttribute("class");
    container.classList.add("container", btn.value);
}

btnMorning.addEventListener("click", function() {
    document.getElementById("emojiImage").src = "Images/yawn_emoji.gif";
    timeTest(btnMorning);
});
btnAfternoon.addEventListener("click", function() {
    document.getElementById("emojiImage").src = "Images/laugh_emoji.gif";
    timeTest(btnAfternoon);
});
btnEvening.addEventListener("click", function() {
    document.getElementById("emojiImage").src = "Images/smile_emoji.gif";
    timeTest(btnEvening);
});
btnNight.addEventListener("click", function() {
    document.getElementById("emojiImage").src = "Images/sleep_emoji.gif";
    timeTest(btnNight);
});