const titleText = ["good morning.", "GOOD AFTERNOON!", "Good Evening!", "ZZZZZZZZZZzzzzz..."];
const subtitleText = ["this is a site that changes energy over time.", "This is a website that changes energy over time!!!", "This is a website that changes in energy over the course of the day.", "ZZZZZZZZZZZZZZZzzzzzzzzzz....."];
const listTitleText = ["i am very tired, this means i have:", "I am FULL of energy, this means I have:", "I am calm as I wind down after a long day, therefore I have:", "ZZZZZzzz..."];
const listItemsText = [
    ["low energy text", "a light sleepy colour scheme", "a simple blocky layout", "a slow typing speed"],
    ["VERY high energy text!", "A bright and active colour scheme!", "A LOUD layout!", "A FAST typing speed!"],
    ["Calm and polite text.", "A deep and relaxing colour scheme.", "A wavy, rounded layout.", "A regular typing speed."],
    ["ZZZZZzzz...", "ZZZZ...", "ZZZZZZZZZZZzzzzzzz.....", "ZZZZZzzzzzz......."]
];
const extraText = ["i've been awake since 6am, and i should be feeling more energised by 12pm.", "I've been feeling SUPER ENERGETIC since 12PM!!! But I will probably calm down around 6pm.", "I have been starting to calm down since 6pm, and I plan to be asleep by 12am tonight.", "ZZZZZZZZZZzzzzzzzzzzzz...... (Its alarm is set for 6am.)"];
const typeSpeed = [100, 25, 50, 200];

let typingTimers = [];

const btnMorning = document.getElementById("btn-morning");
const btnAfternoon = document.getElementById("btn-afternoon");
const btnEvening = document.getElementById("btn-evening");
const btnNight = document.getElementById("btn-night");

// //Temp Function for testing times - grabs container, removes all current classes, replaces with general container class + time class
// function timeTest(btn, time) {
//     for (x = 0; x < typingTimers.length; x++) {
//         clearInterval(typingTimers[x]);
//     }

//     typingTimers = []

//     let mcontainer = document.querySelector(".mainContainer");
//     mcontainer.removeAttribute("class");
//     mcontainer.classList.add("mainContainer", btn.value);

//     let tcontainer = document.querySelector(".timeContainer");
//     tcontainer.removeAttribute("class");
//     tcontainer.classList.add("timeContainer", btn.value);
    

//     //Text
//     typeText(document.getElementById("txt-title"), titleText[time], time);
//     typeText(document.getElementById("txt-subtitle"), subtitleText[time], time);
//     typeText(document.getElementById("txt-listtitle"), listTitleText[time], time);
//     typeText(document.getElementById("txt-further"), extraText[time], time);

//     //List Loop
//     let list = document.getElementById("txt-list");
//     list.innerHTML = "";

//     for (i = 0; i < listItemsText.length; i++) {
//         let item = document.createElement("li");
//         typeText(item, listItemsText[time][i], time);
//         list.appendChild(item);
//     }
// }

function timeUpdate(time, index) {
    for (x = 0; x < typingTimers.length; x++) {
        clearInterval(typingTimers[x]);
    }

    typingTimers = []

    let mcontainer = document.querySelector(".mainContainer");
    mcontainer.removeAttribute("class");
    mcontainer.classList.add("mainContainer", time);

    let tcontainer = document.querySelector(".timeContainer");
    tcontainer.removeAttribute("class");
    tcontainer.classList.add("timeContainer", time);
    
    //Text
    typeText(document.getElementById("txt-title"), titleText[index], index);
    typeText(document.getElementById("txt-subtitle"), subtitleText[index], index);
    typeText(document.getElementById("txt-listtitle"), listTitleText[index], index);
    typeText(document.getElementById("txt-further"), extraText[index], index);

    //List Loop
    let list = document.getElementById("txt-list");
    list.innerHTML = "";

    for (i = 0; i < listItemsText.length; i++) {
        let item = document.createElement("li");
        typeText(item, listItemsText[index][i], index);
        list.appendChild(item);
    }
}

function typeText(para, text, time) {
    para.textContent = ""; //Clears already typed out text from element
    let index = 0;

    let typing = setInterval(function() {
        if (index < text.length) {
            para.textContent += text[index];
            index ++;
        } else {
            clearInterval(typing);
        }
    }, typeSpeed[time]);

    typingTimers.push(typing);
}

let currentHour;

setInterval(function() {
    let currentDate = new Date();
    document.getElementById("real-time").textContent = currentDate.toLocaleTimeString("en-GB");
    document.getElementById("real-date").textContent = currentDate.toLocaleDateString("en-GB");

    let hour = currentDate.getHours();

    if (currentHour != hour) { //If the current hour of the day has changed, check if the site needs to update

        if ((hour >= 6 && hour < 12) && !(currentHour >= 6 && currentHour < 12)) {
            //Image
            document.getElementById("emoji-image").src = "Images/yawn_emoji.gif";

            //Styling & Text
            timeUpdate("morning", 0);

        } else if ((hour >= 12 && hour < 18) && !(currentHour >= 12 && currentHour < 18)) {
            //Image
            document.getElementById("emoji-image").src = "Images/laugh_emoji.gif";

            //Styling & Text
            timeUpdate("afternoon", 1);

        } else if ((hour >= 18 && hour <= 23) && !(currentHour >= 18 && currentHour <= 23)) {
            //Image
            document.getElementById("emoji-image").src = "Images/smile_emoji.gif";

            //Styling & Text
            timeUpdate("evening", 2);

        } else if ((hour >= 0 && hour < 6) && !(currentHour >= 0 && currentHour < 6)) {
            //Image
            document.getElementById("emoji-image").src = "Images/sleep_emoji.gif";

            //Styling & Text
            timeUpdate("night", 3);
        }
        currentHour = hour;
    }
}, 1000);

btnMorning.addEventListener("click", function() {
    //Image
    document.getElementById("emoji-image").src = "Images/yawn_emoji.gif";

    //Styling & Text
    timeUpdate(btnMorning.value, 0);
});
btnAfternoon.addEventListener("click", function() {
    //Image
    document.getElementById("emoji-image").src = "Images/laugh_emoji.gif";
    
    //Styling & Text
    timeUpdate(btnAfternoon.value, 1);
});
btnEvening.addEventListener("click", function() {
    //Image
    document.getElementById("emoji-image").src = "Images/smile_emoji.gif";

    //Styling & Text
    timeUpdate(btnEvening.value, 2);
});
btnNight.addEventListener("click", function() {
    //Image
    document.getElementById("emoji-image").src = "Images/sleep_emoji.gif";

    //Styling & Text
    timeUpdate(btnNight.value, 3);
});