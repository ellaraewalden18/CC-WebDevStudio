const textListOne = ["Hello!", "I'm doing alright, not too many words to type so far today. How are you, Typewriter Two?", "Now that you say that, this conversation does seem to be gradually growing in word count, I enjoy a good typing exercise but if this keeps up I might run out of space!", "Yep, and time."];
const textListTwo = ["Hi! How are you, Typewriter One?", "Things are... alright. I would say the same thing if I didn't need to type this all out.", "And time.", "Yep."];


//Creates new bubble div element with assigned classes and id, adds paragraph element to div and calls bubbleTyping()
function createBubble(side, num) {
    isTyping = true;
    let bub = document.createElement("div");
    bub.classList.add("bubble", side);
    bub.setAttribute("id", side+num);

    document.body.append(bub);

    let para = document.createElement("p");
    para.textContent = "\u00A0";
    bub.append(para);

    bubbleTyping(para, side);
}

//Displays a looping ellipses animation for 4.5 seconds, and then calls function to type text
function bubbleTyping(para, side) {
    let text = "";
    let ellipses = setInterval(function() {

        if (text == "...") {
            text = ".";
        } else {
            text += ".";
        }

        para.textContent = text;
    }, 500)
    
    setTimeout(function() {
        clearInterval(ellipses);
        para.textContent = "\u00A0";

        if (side == "left") {
            bubbleText(para, textListOne.shift());
        } else {
            bubbleText(para, textListTwo.shift());
        }
        
    }, 4500);
}

//Displays bubble text as a typewriter effect
function bubbleText(para, text) {

    let index = 0;

    let typing = setInterval(function() {
        if (index < text.length) {
            para.textContent += text[index];
            index ++;
        } else {
            clearInterval(typing);
        }
    }, 50);

}

function displayTitle() { //Displaying the title text one character at a time
    if (titleIndex < titleFull.length) { //Checking if the full text has been displayed
        title.textContent += titleFull[titleIndex];
        titleIndex ++;
    } else {
        titleCheck = false;
    }
}


//Main - need to make responsive timings. adjust text and page styling

setTimeout(function() {
    createBubble("left", 1)
}, 1000);

setTimeout(function() {
    createBubble("right", 1)
}, 6000);

setTimeout(function() {
    createBubble("left", 2)
}, 13000);

setTimeout(function() {
    createBubble("right", 2)
}, 23000);

setTimeout(function() {
    createBubble("left", 3)
}, 32000);

setTimeout(function() {
    createBubble("right", 3)
}, 44000);

setTimeout(function() {
    createBubble("left", 4)
}, 47000);

setTimeout(function() {
    createBubble("right", 4)
}, 50000);