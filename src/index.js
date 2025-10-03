import "./styles.css";
import * as About from './modules/about.js';
import * as Menu from './modules/menu.js';
import * as Home from './modules/home.js';

let parent = document.getElementById('content');

let home = document.getElementById('home');
let menu = document.getElementById('menu');
let about = document.getElementById('about');

function onDomLoad() {
    let currPage = document.querySelector('button.active');
    
            console.log("home");
    switch (true) {
        case currPage === home:
            Home.render(parent);
            break;
        case currPage === menu:
            Menu.render(parent);
            break;
        case currPage === about:
            About.render(parent);
            break;
    }
}

function toggleClass(el) {
    home.classList.remove('active');
    menu.classList.remove('active');
    about.classList.remove('active');

    el.classList.add('active');
}

function clearPage() {
    let currPage = document.querySelector('button.active');
    
    switch (true) {
        case currPage === home:
            Home.unmount();
            break;
        case currPage === menu:
            Menu.unmount();
            break;
        case currPage === about:
            About.unmount();
            break;
    }
}

home.addEventListener('click', () => {
    clearPage();
    if(!home.classList.contains('active')) {
        Home.render(parent);
    }
    toggleClass(home);
});

menu.addEventListener('click', () => {
    clearPage();
    if(!menu.classList.contains('active')) {
        Menu.render(parent);
    }
    toggleClass(menu);
});

about.addEventListener('click', () => {
    clearPage();
    if(!about.classList.contains('active')) {
        About.render(parent);
    }
    toggleClass(about);
});

addEventListener("DOMContentLoaded", () => { onDomLoad() });