// TODO 1 (Wednesday): make a variable called siteName on the line below.
const siteName = "The Cutest Croissant";

// TODO 2 (Thursday): make a variable called visitCount holding a number.
let visitCount = 1;

// TODO 3 (Thursday): give visitCount a new, bigger number.
visitCount = 3;

// TODO 4 (Thursday): make a variable called showNewLabel holding true or false.
const showNewLabel = true;

// Don't change the lines below. They put your variables on the page.
// You'll learn how they work in Week 2 (Hero section).
document.querySelector(".logo").textContent = siteName;
document.querySelector(".visits").textContent = "Visits: " + visitCount;
document.querySelector(".new-label").hidden = !showNewLabel;
document.querySelector("h1").textContent = "Salutations, user! Welcome in!";
document.querySelector("#hero-button").textContent = "Click me!";

const heroTitle = document.querySelector("h1"); 
heroTitle.textContent = `Hey, User! Take a look around ${siteName}!`;

// document.querySelector("button").textContent = "Join our fabulous " + visitCount + " visitors today!";

let clickCount = 0;
let newResetCount = 0;

function showMessage() {
    clickCount = clickCount + 1;
    document.querySelector("#hero-message").textContent = `You've clicked ${clickCount} times!`;
    console.log("showMessage ran");
    console.log(clickCount);
}

function toggleMenu() {
    const openMenu = document.querySelector("#main-nav");
    openMenu.classList.toggle("open");
}

function resetCount() {
    document.querySelector("#hero-message").textContent = "Count reset!";
    clickCount = 0;
    newResetCount = newResetCount + 1;
    document.querySelector("#main-nav").classList.remove("open");
    console.log(`resetCount ran ${newResetCount} times!`);
}

const resetButton = document.querySelector("#reset-button");
resetButton.addEventListener("click", resetCount);

const heroButton = document.querySelector("#hero-button");
const menuButton = document.querySelector("#menu-button");

heroButton.addEventListener("click", showMessage);
menuButton.addEventListener("click", toggleMenu);

function changeHeadLine() {
    const newChangeHeadLine = document.querySelector("#hero-title")
    newChangeHeadLine.textContent = "Like what you see? Consider joining the team!";
    console.log("changeHeadLine ran");
}

heroTitle.addEventListener("mouseover", changeHeadLine);

// Week 6 Day 3 (December 9th, 2026)
function showFact(fact) {
    const showFact = document.querySelector("#about-fact");
    showFact.textContent = `We bake 200 ${fact} every morning!`;
}

// Week 6 Day 4 (December 10th, 2026)
function showFactOne() {
    showFact("croissants")
}

function showFactTwo() {
    showFact("breadsticks")
}

const factOneButton = document.querySelector("#fact-one");
factOneButton.addEventListener("click", showFactOne);

const factTwoButton = document.querySelector("#fact-two");
factTwoButton.addEventListener("click", showFactTwo);

