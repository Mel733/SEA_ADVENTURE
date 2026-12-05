const dialogue = document.getElementById("pop-up");
const bouttonChoix = document.getElementById("buttonChoix");
const fermerChoix = document.getElementById("fermerChoix");
const bouttonParametre = document.getElementById("bouttonParamtere");
const parametre = document.getElementById("parametre");
const fermerParametre = document.getElementById("fermerParametre");
const musique = new Audio("../../public/mp3/menu.mp3");
const musiqueTracker = new Audio("../../public/mp3/shark-attack.mp3");
const Bouttonjouer = document.getElementById("jouer");
const entree = document.getElementById("entree");



Bouttonjouer.addEventListener("click",()=>{
  Bouttonjouer.style.display = "none"
  entree.style.backdropFilter= "blur(0px)"
  setTimeout(()=>entree.style.display="none", 500)
  musique.play()
  musique.loop=true
  musique.volume=0.3
})




bouttonChoix.addEventListener("click",()=>{
  dialogue.showModal()
  
})

fermerChoix.addEventListener("click", ()=>{
  dialogue.onclose()
  
})

bouttonParametre.addEventListener("click",()=>{
  parametre.showModal()
})

fermerParametre.addEventListener("click",()=>{
  parametre.onclose()
})