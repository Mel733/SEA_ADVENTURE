"use strict"

const compteur = document.getElementById("compteur");
const requin = document.getElementById("requin");
const boucle= setInterval(tracker, 20); //installe un intervalle qui appelle la fonction tracker toutes les 0.020 sec
const musique_perdu = new Audio("asset/mp3/game_over_sound.mp3")
const sound_coin = new Audio("asset/mp3/coins.mp3")
const collectible = document.createElement("img")
collectible.alt="Une image d'un collectible tiré aléatoirement"

collectible.classList.add("collectible")
collectible.style.width = 50 + "px"
collectible.style.height = 50 + "px"





let point = 0; // initialisé à 0
let sourisX = 0; 
let sourisY = 0;
let x = 0;
let y = 0;
let jeuActif = false; //initialisé à false
let vitesse = 0.05;

placercollectible();


function placercollectible(){
  const idCollectible = Math.floor(Math.random()*5)+1
  collectible.src = `asset/img/collectible/${idCollectible}.png`
  document.body.appendChild(collectible)
  collectible.style.left = Math.random() *(window.innerWidth - 150)+ "px";   // place la pièce à un endroit aléatoire avec Math.random
  collectible.style.top = Math.random() * (window.innerHeight- 150)+ "px";   //pour la verticale
//on enlève 100 px sur la largeur et hauteur pour que la pièce apparaisse bien correctement sur la page

}


function defaite(){
  let zone =requin.getBoundingClientRect();   //méthode pour obtenir la taille et la position de la soucoupe
  if((sourisX >zone.left ) && (sourisX < zone.right)&&(sourisY > zone.top)&&(sourisY<zone.bottom && jeuActif == true)){
    //si la souris est à l'intérieur de la soucoupe (entre ses bords gauche/droite et haut/bas) et que le jeu est actif
      musique_perdu.play()
      confirm("Tu as perdu ! Tu as ramassé " + point + " pièces") //on affiche une boite de dialogue confirm
      clearInterval(boucle);   // on arrête l'intervalle en appelant la const boucle
      location.reload();   // on recharge la page
  
  }}



function tracker() {  //fonction tracker
  x = x + (sourisX - x) * vitesse;   // x avance de 15 % de l'écart entre la souris et la soucoupe
  //sourisX - x -> écart entre souris et soucoupe
  //(écart) * 0.15 = 15 % de l'écart, c'est le pas : la distance que parcourt la soucoupe à ce tour
  // x + pas = la nouvelle position sur l'horizontale

  y = y + (sourisY - y) * vitesse;   // pareil pour y (verticale)
  requin.style.left = x-(requin.offsetWidth/2) + "px";   // on divise par deux la largeur de la soucoupe, on soustrait ce résultat à x (sa nouvelle position), puis on rajoute px.
  requin.style.top = y -(requin.offsetHeight/2)+ "px";   //pareil pour la hauteur, sans cette division et soustraction, c'est le coin haut gauche de la soucoupe qui touchait la souris, et ça ne comptait pas toujours comme une défaite
  //maintenant quand la souris s'arrête, le centre de la soucoupe vient se placer sur la souris, ce qui provoque une défaite
  defaite();   //appelle la fonction defaite qui affichera une défaite si la souris et la soucoupe se touchent
  
}





document.addEventListener("mousemove", (event) => {   //event si la souris bouge
   sourisX = event.clientX;   // on change la valeur avec le clientX, coordonnée horizontale du curseur
   sourisY = event.clientY;   // pareil mais verticale, cela va permettre à la soucoupe de nous suivre
})


collectible.addEventListener("mouseover", ()=>{  //event quand la souris est sur la pièce
  point = point + 1;   //on ajoute 1 au score
  compteur.textContent = ("Score : " + point);  //on change le texte
  placercollectible();   //appelle la fonction pour changer de façon aléatoire la pièce
  if (point >=20){
    compteur.textContent = ("Niveau 2: Pièces : "+ point); //changement texte compteur
    vitesse = 0.1 //augmente la vitesse
  }else if (point >= 35){
    compteur.textContent = ("Niveau 3 : Pièces : "+ point);
    vitesse = 0.15
  }
})



setTimeout(()=>{   //un set time out sous forme de fonction fléchée pour changer le jeu actif en true avec 1sec, pour éviter que la boite de dialogue apparaisse immédiatement en lançant le jeu
  jeuActif = true;

}, 2000)


