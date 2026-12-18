const questionScreen=document.getElementById("questionScreen");
const placeScreen=document.getElementById("placeScreen");
const finalScreen=document.getElementById("finalScreen");
const noBtn=document.getElementById("noBtn");

function moveNoButton(){
  const pad=12;
  const maxX=Math.max(pad,window.innerWidth-noBtn.offsetWidth-pad);
  const maxY=Math.max(pad,window.innerHeight-noBtn.offsetHeight-pad);
  noBtn.style.left=(pad+Math.random()*(maxX-pad))+"px";
  noBtn.style.top=(pad+Math.random()*(maxY-pad))+"px";
}
// «Нет» убегает при наведении и при попытке коснуться. Нажать её нельзя.
noBtn.addEventListener("pointerenter",moveNoButton);
noBtn.addEventListener("pointerdown",e=>{e.preventDefault();moveNoButton()});
noBtn.addEventListener("touchstart",e=>{e.preventDefault();moveNoButton()},{passive:false});

document.getElementById("yesBtn").addEventListener("click",()=>{
  noBtn.style.display="none";
  questionScreen.classList.add("hidden");
  placeScreen.classList.remove("hidden");
});

document.querySelectorAll(".place").forEach(button=>{
  button.addEventListener("click",()=>{
    document.getElementById("chosenPlace").textContent="Твой выбор: "+button.dataset.place;
    placeScreen.classList.add("hidden");
    finalScreen.classList.remove("hidden");
    makeHearts(22);
  });
});

document.getElementById("restartBtn").addEventListener("click",()=>{
  finalScreen.classList.add("hidden");
  questionScreen.classList.remove("hidden");
  noBtn.style.display="block";
  moveNoButton();
});

function makeHearts(count){
  for(let i=0;i<count;i++){
    const heart=document.createElement("span");
    heart.className="heart-float";
    heart.textContent=Math.random()>.25?"♥":"✦";
    heart.style.left=Math.random()*100+"vw";
    heart.style.fontSize=(12+Math.random()*18)+"px";
    heart.style.animationDuration=(4+Math.random()*4)+"s";
    document.getElementById("hearts").appendChild(heart);
    setTimeout(()=>heart.remove(),8500);
  }
}
setInterval(()=>makeHearts(1),900);
