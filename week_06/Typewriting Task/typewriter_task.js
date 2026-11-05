// Setting up variables for creating a typewriter effect
const title = document.querySelector('h1');
const descript = document.querySelector('h3');
const para = document.querySelector('#typewriter');

const titleFull = "Welcome to my Website!";
const descriptFull = "This is a simple website to demonstrate implementing JavaScript into a webpage to manipulate webpage elements.";
const paraFull = "This is an example paragraph!";

let titleCheck = true;
let descriptCheck = true;
let paraCheck = true;

let titleIndex = 0;

function displayTitle() { //Displaying the title text one character at a time
    if (titleIndex < titleFull.length) { //Checking if the full text has been displayed
        title.textContent += titleFull[titleIndex];
        titleIndex ++;
    } else {
        titleCheck = false;
    }
}

let descriptIndex = 0;
function displayDescript() { //Displaying the description text one character at a time
    if (descriptIndex < descriptFull.length) { //Checking if the full text has been displayed
        descript.textContent += descriptFull[descriptIndex];
        descriptIndex ++;
    } else {
        descriptCheck = false;
    }
}

let paraIndex = 0;
function displayPara() { //Displaying the paragraph text one character at a time
    if (paraIndex < paraFull.length) { //Checking if the full text has been displayed
        para.textContent += paraFull[paraIndex];
        paraIndex ++;
    } else {
        paraCheck = false;
    }
}


if (titleCheck) {
    titleInter = setInterval(displayTitle, 100); //Updating text every 100 milliseconds
} else {
    clearInterval(titleInter);
}

if (descriptCheck) {
    descriptInter = setInterval(displayDescript, 100); //Updating text every 100 milliseconds
} else {
    clearInterval(descriptInter);
}

if (paraCheck) {
    paraInter = setInterval(displayPara, 100); //Updating text every 100 milliseconds
} else {
    clearInterval(paraInter);
}


// setInterval(displayDescript, 100); //Updating text every 1/2second

// setInterval(displayPara, 100); //Updating text every 1/2second