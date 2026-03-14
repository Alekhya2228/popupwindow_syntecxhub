let modal = document.getElementById("modal");
let openBtn = document.getElementById("openBtn");
let closeBtn = document.querySelector(".close");

openBtn.onclick = function(){
    modal.style.display = "flex";
}

closeBtn.onclick = function(){
    modal.style.display = "none";
}

window.onclick = function(event){
    if(event.target == modal){
        modal.style.display = "none";
    }
}