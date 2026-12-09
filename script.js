const slides = document.getElementsByClassName("mySlides");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const logo = document.getElementsByClassName("logo")[0];
const paragraphs = document.getElementsByTagName("p");
const navLinks = document.querySelectorAll("nav a");

// Change some styles (example)
logo.style.color = "#5a4fcf";

for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.fontFamily = "Arial, sans-serif";
}

navLinks.forEach(function(link) {
    link.style.transition = "0.3s";
});

// Slideshow
let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function showSlides(n) {
    let i;

    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }

    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slides[slideIndex - 1].style.display = "block";
}

// Auto slide every 4 seconds
setInterval(function() {
    plusSlides(1);
}, 4000);