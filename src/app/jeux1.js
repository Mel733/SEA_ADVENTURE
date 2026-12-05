"use strict"

const compteur = document.getElementById("compteur");
const requin = document.getElementById("requin");
const boucle = setInterval(tracker, 20);   //appelle tracker toutes les 0.020 sec

const musique_perdu = new Audio("../../../public/mp3/game_over_sound.mp3");
const sound_item = new Audio("../../../public/mp3/item_pick.mp3");
const musique = new Audio("../../../public/mp3/shark-attack.mp3");

const collectible = document.createElement("img");
const fondNiveau1 = document.getElementById("fond1");
const fondNiveau2 = document.getElementById("fond2");
const fondNiveau3 = document.getElementById("fond3");
const perdu = document.getElementById("perdu");
const score = document.getElementById("score");


collectible.alt = "Une image d'un collectible tiré aléatoirement"

collectible.classList.add("collectible")
collectible.style.width = 50 + "px"
collectible.style.height = 50 + "px"

let point = 0;
let sourisX = 0;
let sourisY = 0;
let x = 0;
let y = 0;
let jeuActif = false;
let vitesse = 0.05;

musique.currentTime = 0;
musique.play();
musique.loop = true;
musique.volume = 0.3;
placercollectible();


function placercollectible() {
    const idCollectible = Math.floor(Math.random() * 5) + 1
    collectible.src = `../../../public/img/collectible/${idCollectible}.png`
    document.body.appendChild(collectible)
    collectible.style.left = Math.random() * (window.innerWidth - 150) + "px";
    collectible.style.top = Math.random() * (window.innerHeight - 150) + "px";
    //on enlève 150 px pour que la pièce reste dans la page
}


function defaite() {
    let zone = requin.getBoundingClientRect();   //taille et position du requin
    //si la souris est dans le requin et que le jeu est actif
    if ((sourisX > zone.left) && (sourisX < zone.right) && (sourisY > zone.top) && (sourisY < zone.bottom) && (jeuActif == true)) {
        jeuActif = false;
        clearInterval(boucle);
        musique.pause();
        musique_perdu.play();
        perdu.showModal();
        document.body.style.cursor = "pointer"
        score.textContent = "Perdu ton score est de " + point;
        score.style.color = "white";
    }
}




function tracker() {
    //le requin avance d'une partie (vitesse) de l'écart avec la souris
    x = x + (sourisX - x) * vitesse;
    y = y + (sourisY - y) * vitesse;
    //on enlève la moitié de la taille du requin pour centrer le requin sur la souris
    requin.style.left = x - (requin.offsetWidth / 2) + "px";
    requin.style.top = y - (requin.offsetHeight / 2) + "px";
   if (sourisX < x) {
    requin.style.transform = "scaleX(-1)";
} else {
    requin.style.transform = "scaleX(1)";
}

    defaite();
}





document.addEventListener("mousemove", (event) => {
    sourisX = event.clientX;
    sourisY = event.clientY;
   
})




collectible.addEventListener("mouseover", () => {
    sound_item.play()
    point = point + 1;
    compteur.textContent = ("Score : " + point);
    placercollectible();
    if (point > 30) {
        compteur.textContent = ("Score : " + point);
        fondNiveau3.classList.add("visible")
        collectible.src = `asset/img/piece-de-monnaie.png`;
        vitesse = 0.15
    } else if (point > 20) {
        compteur.textContent = ("Score : " + point);
        fondNiveau2.classList.add("visible");
        vitesse = 0.1
    }
})


setTimeout(() => {   //après 2 sec, le jeu devient actif
    jeuActif = true;
}, 2000)