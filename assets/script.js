// Déclaration des variables 
console.log(window);
console.log(document);

// selection de l'element body
// let elementBody = document
let elementBody = document.querySelector("body");
console.log(elementBody);

//selection de 1er element par son id 
let firstElementinput = document.getElementById("firstColor");
console.log(firstElementinput);

//selection de 2eme element par son id 
let secondElementinput = document.querySelector("#secondColor");
console.log(secondElementinput);

// phase d'évenement 

// Evenement du premier input
firstColor.addEventListener("input",(evt)=> {
    //console.log(evt);

    elementBody.style = `background: linear-gradient(to right, ${firstElementinput.value}, ${secondElementinput.value})`;

    document.querySelector("p").innerText = elementBody.style.background;
})


// Evenement du deuxieme input avec une fonction anonyme
secondColor.addEventListener("input", function(evt)  {
    //console.log("Bonjour brother");
    elementBody.style = `background: linear-gradient(to right , ${firstElementinput.value}, ${secondElementinput.value})`;

    document.querySelector("p").innerText = elementBody.style.background;
})