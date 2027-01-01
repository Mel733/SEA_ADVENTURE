`use strict`

const portrait = window.matchMedia("(orientation: portrait)");
let enPause = portrait.matches;

portrait.addEventListener("change", () => {
    enPause = portrait.matches; //change la valeur de enPause lors des changements paysage/portrait
})


function trackerJeu() {
    const compteurTracker = document.getElementById("compteur");
    const requinTracker = document.getElementById("requin");
    const boucleTracker = setInterval(tracker, 20);   //appelle tracker toutes les 0.020 sec

    const musique_perdu = new Audio("../../public/mp3/game_over_sound.mp3");
    const sound_item = new Audio("../../public/mp3/item_pick.mp3");
    const musique = new Audio("../../public/mp3/shark-attack.mp3");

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
    let sourisX = window.innerWidth / 2;
    let sourisY = window.innerHeight / 2;
    let x = 0;
    let y = 0;
    let jeuActif = false;
    let vitesse = 0.05;

    musique.currentTime = 0;
    musique.loop = true;
    musique.volume = 0.3;
    musique.play();
    placercollectible();


    function placercollectible() {
        const idCollectible = Math.floor(Math.random() * 5) + 1
        collectible.src = `../../public/img/collectible/${idCollectible}.png`
        document.body.appendChild(collectible)
        collectible.style.left = Math.random() * (window.innerWidth - 150) + "px";
        collectible.style.top = Math.random() * (window.innerHeight - 150) + "px";
        //on enlève 150 px pour que la pièce reste dans la page
    }


    function defaite() {
        let zone = requinTracker.getBoundingClientRect();   //taille et position du requin
        //si la souris est dans le requin et que le jeu est actif
        if ((sourisX > zone.left) && (sourisX < zone.right) && (sourisY > zone.top) && (sourisY < zone.bottom) && (jeuActif == true)) {
            jeuActif = false;
            clearInterval(boucleTracker);
            musique.pause();
            musique_perdu.volume = 0.3;
            musique_perdu.play();
            perdu.showModal();
            document.body.style.cursor = "pointer"
            score.textContent = "Perdu, ton score est de " + point;
            score.style.color = "white";
        }
    }


    function tracker() {
        if (enPause) {
            return; //si en pause, on arrête la fonction
        }
        sourisX = sourisX + directionX * 8; //la vitesse de déplacement sur mobile
        sourisY = sourisY + directionY * 8;
        sourisX = Math.max(0, Math.min(sourisX, window.innerWidth - sous_marin.offsetWidth));
        sourisY = Math.max(0, Math.min(sourisY, window.innerHeight - sous_marin.offsetHeight));
        sous_marin.style.left = sourisX + "px";
        sous_marin.style.top = sourisY + "px";
        //le requin avance d'une partie (vitesse) de l'écart avec la souris
        x = x + (sourisX - x) * vitesse;
        y = y + (sourisY - y) * vitesse;
        //on enlève la moitié de la taille du requin pour centrer le requin sur la souris
        requinTracker.style.left = x - (requinTracker.offsetWidth / 2) + "px";
        requinTracker.style.top = y - (requinTracker.offsetHeight / 2) + "px";
        if (sourisX < x) {
            requinTracker.style.transform = "scaleX(-1)";
            sous_marin.style.transform = "scaleX(-1)";
        } else {
            requinTracker.style.transform = "scaleX(1)";
            sous_marin.style.transform = "scaleX(1)";
        }
        toucheCollectible();
        defaite();
    }


    document.addEventListener("mousemove", (event) => {
        sourisX = event.clientX; //pour ordi
        sourisY = event.clientY;
    })


    function rammasser() {
        sound_item.volume = 0.2;
        sound_item.play();
        point = point + 1;
        compteurTracker.textContent = ("Score : " + point);
        placercollectible();
        if (point > 30) {
            compteurTracker.textContent = ("Score : " + point);
            fondNiveau3.classList.add("visible")
            collectible.src = `../../public/img/piece-de-monnaie.png`;
            vitesse = 0.15
        } else if (point > 20) {
            compteurTracker.textContent = ("Score : " + point);
            fondNiveau2.classList.add("visible");
            vitesse = 0.1
        }
    }


    function toucheCollectible() {
        let zoneSous_marin = sous_marin.getBoundingClientRect()
        let zoneCollectible = collectible.getBoundingClientRect();
        if ((zoneSous_marin.right > zoneCollectible.left) && (zoneSous_marin.left < zoneCollectible.right) && (zoneSous_marin.bottom > zoneCollectible.top) && (zoneSous_marin.top < zoneCollectible.bottom) && (jeuActif == true)) {
            rammasser()
        }
    }


    setTimeout(() => {   //après 2 sec, le jeu devient actif
        jeuActif = true;
    }, 2000)
}



function blaster() {
    const fond = document.getElementById("fondBlaster");
    const compteur = document.getElementById("compteur");
    const perdu = document.getElementById("perdu");
    const score = document.getElementById("score");
    const musique = new Audio("../../public/mp3/shark-attack.mp3");
    const musique_perdu = new Audio("../../public/mp3/game_over_sound.mp3");
    const tire = new Audio("../../public/mp3/shoot.mp3");
    const explosionSon = new Audio("../../public/mp3/explosion.mp3");

    let droiteFond = 0;
    let point = 0;
    let sourisX = window.innerWidth / 2;
    let sourisY = window.innerHeight / 2;
    let boucleCreation;
    let partieFinie = false;

    musique.currentTime = 0;
    musique.loop = true;
    musique.volume = 0.3;
    musique.play()


    function deplacementFond() {
        if (enPause) {
            return;
        }
        droiteFond = droiteFond - 2;
        fond.style.backgroundPosition = droiteFond + "px";
    }

    const boucle = setInterval(deplacementFond, 100);


    function perdre() {
        musique.pause();
        musique_perdu.play();
        perdu.showModal();
        partieFinie = true;
        clearInterval(boucleCreation);

        document.body.style.cursor = "pointer";
        score.textContent = ("Perdu, votre score est de : " + point);
        score.style.color = "white";
    }


    function deplacerSous_marin() {
        if (enPause || partieFinie) {
            return;
        }
        sourisX = sourisX + directionX * 8; //la vitesse
        sourisY = sourisY + directionY * 8;
        sourisX = Math.max(0, Math.min(sourisX, window.innerWidth - sous_marin.offsetWidth));
        sourisY = Math.max(0, Math.min(sourisY, window.innerHeight - sous_marin.offsetHeight));
        sous_marin.style.left = sourisX + "px";
        sous_marin.style.top = sourisY + "px";
    }

    const boucleBlaster = setInterval(deplacerSous_marin, 20)


    function tirer(departX, departY) { 
       
        tire.volume = 0.2;
        tire.play();
        const missile = document.createElement("img");

        missile.src = `../../public/img/torpille.png`;
        missile.alt = "image d'une torpille";

        missile.style.position = "fixed";
        missile.style.left = departX + "px";
        missile.style.top = departY + "px";
        document.body.appendChild(missile);
        let droiteMissile = departX;


        function deplacerMissile() {
            if (enPause) {
                return;
            }
            if (partieFinie) {
                clearInterval(boucleMissile);
                return;
            }
            droiteMissile = droiteMissile + 2;
            missile.style.left = droiteMissile + "px";

            const requins = document.querySelectorAll(".requin");

            for (const requin of requins) {
                if (requin) {
                    const rectMissile = missile.getBoundingClientRect();
                    const rectRequin = requin.getBoundingClientRect();
                    if ((rectMissile.right > rectRequin.left) && (rectMissile.left < rectRequin.right) && (rectMissile.top < rectRequin.bottom) && (rectMissile.bottom > rectRequin.top)) {
                        const explosion = document.createElement("img");
                        explosion.src = `../../public/img/explosion.gif`;
                        explosion.alt = "Animation d'une explosion";
                        explosion.style.position = "absolute";
                        explosion.style.left = rectRequin.left + "px";
                        explosion.style.top = rectRequin.top + "px";
                        explosion.style.width = 100 + "px";
                        explosion.style.height = 100 + "px";
                        document.body.appendChild(explosion);
                        explosionSon.volume = 0.1;
                        explosionSon.play();
                        setTimeout(() => {
                            explosion.remove()
                        }, 600)
                        point = point + 1;
                        compteur.textContent = ("Score : " + point);
                        clearInterval(boucleCreation);
                        if (point > 100) {
                            boucleCreation = setInterval(creerRequin, 200);
                        }
                        else if (point > 75) {
                            boucleCreation = setInterval(creerRequin, 250);
                        } else if (point > 45) {
                            boucleCreation = setInterval(creerRequin, 300);
                        } else if (point > 30) {
                            boucleCreation = setInterval(creerRequin, 500);
                        } else if (point > 15) {
                            boucleCreation = setInterval(creerRequin, 1000);
                        } else if (point >= 0) {
                            boucleCreation = setInterval(creerRequin, 2000);
                        }
                        requin.remove();
                        missile.remove();
                        clearInterval(boucleMissile)
                    }
                }
            }

            if (droiteMissile > window.innerWidth) {
                missile.remove();
                clearInterval(boucleMissile)
            }
        }

        const boucleMissile = setInterval(deplacerMissile, 10)
    }


    document.addEventListener("pointerdown", (event) => { //on appuie
        if(event.pointerType !== "mouse"){
            return;
        }
        if (partieFinie || enPause) {
            return;
        }
     
        tirer(event.clientX, event.clientY);
    });


    function creerRequin() {
        if (enPause) {
            return;
        }
        const requin = document.createElement("img");
        requin.classList.add("requin");
        requin.src = `../../public/img/shark.svg`;
        requin.alt = "Une image d'un mégalodon";

        document.body.appendChild(requin);
        requin.style.position = "absolute";
        requin.style.transform = "scaleX(-1)";
        requin.style.right = 0 + "px";
        requin.style.top = Math.random() * (window.innerHeight - 150) + "px";
        let gaucheRequin = 0;
        let pas = 2;
        if (point > 100) {
            pas = 7;
        } else if (point > 75) {
            pas = 6
        } else if (point > 45) {
            pas = 5;
        } else if (point > 30) {
            pas = 4;
        } else if (point > 15) {
            pas = 3;
        }

        function deplacerRequin() {
            if (enPause) {
                return;
            }
            if (partieFinie) {
                clearInterval(boucleDeplacement);
                clearInterval(boucle);
                return;
            }

            gaucheRequin = gaucheRequin + pas;
            requin.style.right = gaucheRequin + "px";
            if (gaucheRequin > window.innerWidth) {
                perdre();
            }
            if (!requin.isConnected) {
                clearInterval(boucleDeplacement)
            }
        }


       
        

        const boucleDeplacement = setInterval(deplacerRequin, 20)

    }

  
   const boutonMissile = document.getElementById("boutonMissile");

   boutonMissile.addEventListener("pointerdown", (event) => {  //pour le bouton sur tactile
  
            if (partieFinie || enPause) {
                return;
            }
            if (event.pointerType == "mouse") { //on vérifie si c'est une souris
                return;
            }
            tirer(sourisX, sourisY)
        })

    document.addEventListener("pointermove", (event) => { //version ordi
        if (event.pointerType !== "mouse") {
            return;
        }
        sourisX = event.clientX;
        sourisY = event.clientY;
        const requins = document.querySelectorAll(".requin");
        for (const requin of requins) {
            const rectRequin = requin.getBoundingClientRect();
            const zoneSous_marin = sous_marin.getBoundingClientRect();
            if ((zoneSous_marin.right > rectRequin.left) && (zoneSous_marin.left > rectRequin.right) && (zoneSous_marin.top < rectRequin.bottom) && (zoneSous_marin.bottom < rectRequin.top)) {
                perdre();
            }
        }
    });

    boucleCreation = setInterval(creerRequin, 2000);
   
}


const grosCercle = document.querySelector(".grosCercle");
const petitCercle = document.getElementById("petitCercle");
const sous_marin = document.getElementById("sousMarin");
let cercleY = 0;
let cercleX = 0;
let directionX = 0;
let directionY = 0;


function joistick(event) { //animation du joystick
    cercleX = event.clientX;//clientX est la position horizontale du doigt ou de la souris dans la fenêtre
    cercleY = event.clientY;
    const zone = grosCercle.getBoundingClientRect(); //la zone du gros cercle
    const centreX = zone.left + zone.width / 2; //on calcule son centre à l'horizontale : la gauche + la largeur / 2
    const centreY = zone.top + zone.height / 2; //pareil mais à la verticale
    let ecartX = cercleX - centreX; //on calcule l'écart entre le doigt (ou la souris) et le centre du cercle
    let ecartY = cercleY - centreY;
    const rayon = zone.width / 2; //le rayon est la moitié de la largeur du grosCercle
    let distance = Math.hypot(ecartX, ecartY);//calcule la distance entre le doigt et le centre (Pythagore)
    if (distance > rayon) { //si la distance est supérieure au rayon
        ecartX = ecartX / distance * rayon; // on met à jour la variable
        ecartY = ecartY / distance * rayon;
    }
    petitCercle.style.top = ecartY + "px"; //on déplace le petit cercle
    petitCercle.style.left = ecartX + "px";

    directionX = ecartX / rayon;
    directionY = ecartY / rayon;
}


function lacher() {
    petitCercle.style.top = 0 + "px"; //on le remet à sa place
    petitCercle.style.left = 0 + "px";
    directionX = 0;
    directionY = 0;
}


grosCercle.addEventListener("pointermove", (event) => {
    joistick(event) //on appelle la fonction lors de l'utilisation du gros cercle
});

grosCercle.addEventListener("pointerup", () => {
    lacher()
})


if (document.getElementById("requin")) {
    trackerJeu()
} else if (document.getElementById("fondBlaster")) {
    blaster()
}