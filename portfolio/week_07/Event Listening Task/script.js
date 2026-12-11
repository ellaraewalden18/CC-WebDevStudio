//Task 1
const activebtn = document.querySelector('#activate');
const deactivebtn = document.querySelector('#deactivate');

let body = document.querySelector('body');

function activeStyle() {
    body.classList.add('body-style');
}

function deactivateStyle() {
    body.classList.remove('body-style');
}

activebtn.addEventListener('click', activeStyle);
deactivebtn.addEventListener('click', deactivateStyle);

//Task 2

const testinput = document.getElementById('testinput');

function showInput() {
    document.getElementById('testoutput').textContent = testinput.value;
}

testinput.addEventListener('input', showInput);

//Task 3

const image = document.getElementById('catimg');

function moveImage(keyVal) {
    if (keyVal == 'ArrowLeft') {
        let pos = parseInt(image.style.left, 10);
        image.style.left = (pos-10)+'px';

    } else if (keyVal == 'ArrowRight') {
        let pos = parseInt(image.style.left, 10);
        image.style.left = (pos+10)+'px';

    } else if (keyVal == 'ArrowUp') {
        let pos = parseInt(image.style.top, 10);
        image.style.top = (pos-10)+'px';

    } else if (keyVal == 'ArrowDown') {
        let pos = parseInt(image.style.top, 10);
        image.style.top = (pos+10)+'px';
    }
}

document.addEventListener("keydown", function (e) {
    const key = e.key;

    moveImage(key);

});