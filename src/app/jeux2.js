const fond = document.getElementById("fondBlaster");
const compteur = document.getElementById("compteurBlaster");
const perdu = document.getElementById("perdu");
let droiteFond = 0;
let gaucheRequin = 0;
let point = 0;
let sourisX = 0;
let sourisY = 0;

function deplacementFond(){
    droiteFond = droiteFond - 2;
    fond.style.backgroundPosition = droiteFond + "px";
}

const boucle = setInterval(deplacementFond, 100);








document.addEventListener("click",(event)=>{
    const missile = document.createElement("img");
    missile.classList.add("missile")
    missile.src = `../../public/img/torpille.png`;
    missile.alt = "image d'une torpille";
    sourisX = event.clientX;
    sourisY = event.clientY;
    missile.style.position = "absolute";
    missile.style.left = sourisX + "px";
    missile.style.top = sourisY + "px";
    document.body.appendChild(missile);
    let droiteMissile = sourisX;


    function deplacerMissile(){
    droiteMissile = droiteMissile + 2;
    missile.style.left = droiteMissile + "px";

    const requin = document.querySelector(".requin");

    if(requin){
        const rectMissile = missile.getBoundingClientRect();
        const rectRequin = requin.getBoundingClientRect();
      if((rectMissile.right >rectRequin.left) && (rectMissile.left<rectRequin.right) && (rectMissile.top <rectRequin.bottom) && (rectMissile.bottom>rectRequin.top)){
        point =point+ 1;
        requin.remove();
       missile.remove();
       clearInterval(boucleMissile)
        compteur.textContent = "Score : "+ point;  
        }}
    
     

    if(droiteMissile>window.innerWidth){
        document.body.removeChild(missile)
        clearInterval(boucleMissile)
    }
}
 
    const boucleMissile = setInterval(deplacerMissile, 10)
})


function creerRequin(){
    const requin = document.createElement("img");
    requin.classList.add("requin");
    requin.src = `../../public/img/shark.svg`;
    requin.alt = "Une image d'un mégalodon";
    requin.style.width= 100 + "px";
    document.body.appendChild(requin);
    requin.style.position = "absolute";
    requin.style.transform = "scaleX(-1)";
    requin.style.right = 0 + "px";

    function deplacerRequin(){
        gaucheRequin = gaucheRequin + 2;
        requin.style.right = gaucheRequin + "px";
        if(gaucheRequin>window.innerWidth){
            clearInterval(boucleDeplacement);
            clearInterval(boucle);
            perdu.showModal()
            document.body.style.cursor = "pointer"
            
        }
        if(! requin.isConnected){
            clearInterval(boucleDeplacement)
        }
    }
 const boucleDeplacement = setInterval(deplacerRequin, 20)
    
}

creerRequin()



