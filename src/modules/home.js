let p1;
let p2;
let h2;
let b;
let btn;

function makeElements() {
    p1 = document.createElement('p');
    p2 = document.createElement('p');
    h2 = document.createElement('h2');
    b = document.createElement('b');
    btn = document.createElement('button');
}

function addData() {
    p2.textContent = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut molestie justo vel laoreet posuere. Nam vestibulum vulputate interdum. In finibus sagittis ipsum sit amet posuere.';
    h2.textContent = 'myCafe';
    b.textContent = 'Welcome To';
    btn.textContent = 'learn more';
}

function appendElements(parent) {
    p1.appendChild(b);
    
    parent.appendChild(p1);
    parent.appendChild(h2);
    parent.appendChild(p2);
    parent.appendChild(btn);
}

export function render(parent) {
    makeElements();
    addData();
    appendElements(parent);
}

export function unmount() {
    p1.remove();
    p2.remove();
    h2.remove();
    b.remove();
    btn.remove();

    p1 = undefined;
    p2 = undefined;
    h2 = undefined;
    b = undefined;
    btn = undefined;
}
