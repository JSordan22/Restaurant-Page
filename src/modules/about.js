let p;

function makeElements() {
    p = document.createElement('p');
}

function addData() {
    p.textContent = 'we are evil cafe muhahaha';
}

function appendElements(parent) {
    parent.appendChild(p);
}

export function render(parent) {
    makeElements();
    addData();
    appendElements(parent);
}

export function unmount() {
    p.remove();
    p = undefined;
}
