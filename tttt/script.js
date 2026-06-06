// Welcome Message
window.addEventListener("load", () => {
    alert("Welcome to the Web Pages Project!");
});

// Image Click Effect
const image = document.querySelector("img");

image.addEventListener("click", () => {
    image.style.transform = "scale(1.1)";
    image.style.transition = "0.5s";

    setTimeout(() => {
        image.style.transform = "scale(1)";
    }, 500);
});

// Heading Color Change
const heading = document.querySelector("h1");

heading.addEventListener("mouseover", () => {
    heading.style.color = "blue";
});

heading.addEventListener("mouseout", () => {
    heading.style.color = "black";
});

// College Link Click Message
const link = document.querySelector("a");

link.addEventListener("click", () => {
    alert("You are being redirected to KB College Website.");
});

// Scroll Progress in Console
window.addEventListener("scroll", () => {
    let scrollTop = document.documentElement.scrollTop;
    let docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    let progress = (scrollTop / docHeight) * 100;

    console.log(`Page Scrolled: ${progress.toFixed(0)}%`);
});