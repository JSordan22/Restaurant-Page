let p;

function makeElements() {
    p = document.createElement('p');
}

function addData() {
    p.textContent = 'we are evil cafe muhahaha';
}

function appendElement(parent) {
    parent.appendChild(p);
}

export function render(parent) {
    makeElements();
    addData();
    appendElement(parent);
}

export function unmount() {
    p.remove();
    p = undefined;
}
