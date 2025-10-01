import "./styles.css";
import * as About from './modules/about.js';

let parent = document.getElementById('content');

let home = document.getElementById('home');
let menu = document.getElementById('menu');
let about = document.getElementById('about');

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
            //Home.unmount();
            break;
        case currPage === menu:
            //Menu.unmount();
            break;
        case currPage === about:
            About.unmount();
            break;
    }
}

home.addEventListener('click', () => {
    clearPage();
    toggleClass(home);
});

menu.addEventListener('click', () => {
    clearPage();
    toggleClass(menu);
});

about.addEventListener('click', () => {
    clearPage();
    if(!about.classList.contains('active')) {
        About.render(parent);
    }
    toggleClass(about);
});