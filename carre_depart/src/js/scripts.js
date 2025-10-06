document.addEventListener("DOMContentLoaded", () => {
    console.log("hi")
    const col = document.querySelectorAll(".col")
    const cartes = document.querySelectorAll(".carte");
    const back = document.querySelectorAll(".back");

    console.log(cartes)

    for(let i = 0; i < col.length; i++) {
        col[i].addEventListener("click", function() {
            if (back[i].classList.contains("d-none")){
                console.log("flip"); //Juste pour montrer dans la console si l'evenement "click" fonctionne correctement :P
                cartes[i].classList.add("d-none");
                back[i].classList.remove("d-none");
            } else {
                console.log("flip");
                
                cartes[i].classList.remove("d-none");
                back[i].classList.add("d-none");
            }


        });
    }
})




