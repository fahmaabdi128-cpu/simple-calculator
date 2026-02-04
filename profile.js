// select elements
const nameInput = document.getElementById("nameInput");
const teachInput = document.getElementById("techInput");
const goalInput = document.getElementById("goalInput");

const updateBtn = document.getElementById("updateBtn");
const themeBtn = document.getElementById("themeBtn");
const resetbtn = document.getElementById("resetbtn");

const card = document.getElementById("card");
const cardName = document.getElementById("cardName");
const cardtech = document.getElementById("cardtech");
const cardgoal = document.getElementById("cardgoal");
 
const page = document.getElementById("page");

let dark = false;

// update card 
updateBtn.addEventlisteners("click,function"()) {
    cardName.textcontext = nameInput.value;
    cardtech.textcontext = techInput.value;
    cardgoal.textcontext = goalInput.value;

    card.style.border = "1px solid black";
    card.style.padding ="10px";
    card.style.background = "eee";
});

// toggle theme
themeBtn.addEventlisteners("click function()") {
    if (dark===false) {
        page.style.background = black;
        page.style.color = white;
        dark = true;
    } else {
        page.style.background = white;
        page.style.color = black;
        dark = false;
    }
});

// reset
resetbtn.addEventlistener("click function ()"){
    nameInput.value = "";
    nameInput.value = "";
    nameInput. value = "";

    cardName.textcontext = "your Name";
    cardtech.textcontext = "your tech";
    cardgoal.textContext = "your goal";

    card.style.border = "None";
    card.style.padding = "0";
});
// build a calculator application.
// operation, addition, substraction,multiplication