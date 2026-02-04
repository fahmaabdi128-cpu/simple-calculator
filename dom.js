let about = document.getElementsbyId('about');
about . textcontent = "welcome";
about.style .color = "red";
// document object model

// event handling
let contantBtn = document.getElementById('contant');
contanctBtn.addEventlistener('click,() => {
    contantBtn. style.color = "indigo";
    alert("button clicked");
});
