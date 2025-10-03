import burgerImg from '../images/burger.png';

let sect;
let div;
let h2;
let b;
let p;
let img;

function makeMenuItem() {
    sect = document.createElement('section');
    div = document.createElement('div');
    h2 = document.createElement('h2');
    b = document.createElement('b');
    p = document.createElement('p');
    img = new Image();
}

function addData(itemName, itemDesc, imgSrc, imgAlt) {
    sect.classList.add('menu-item');
    div.classList.add('container');
    b.textContent = itemName;
    p.textContent = itemDesc;
    img.src = imgSrc;
    img.setAttribute('alt', imgAlt);
}

function appendElements(parent) {
    h2.appendChild(b);

    div.appendChild(h2);
    div.appendChild(p);
    
    sect.appendChild(div);
    sect.appendChild(img);

    parent.appendChild(sect);
}

export function render(parent) {
    makeMenuItem();
    addData('The Heartstopper Deluxe', 'A towering stack of meat, cheese, and poor life choices. Comes with a free side of denial and a complimentary nap afterward.', burgerImg, 'The image of the almighty heartstopper deluxe... yum');
    appendElements(parent);
}

export function unmount() {
    sect.remove();
    div.remove();
    h2.remove();
    b.remove();
    p.remove();
    img.remove();

    sect = undefined;
    div = undefined;
    h2 = undefined;
    b = undefined;
    p = undefined;
    img = undefined;
}


/*

        <section class="menu-item">
            <div class="container">
                <h2><b>The Heartstopper Deluxe</b></h2>
                <p>A towering stack of meat, cheese, and poor life choices. Comes with a free side of denial and a complimentary nap afterward.</p>
            </div>
            <img src="./images/burger.png" alt="The image of the almighty heartstopper deluxe... yum">
        </section>
*/