let jmeno = document.getElementById("jmeno");
let tlacitko = document.getElementById("btn");
let vysledek = document.getElementById("vysledek");

tlacitko.addEventListener("click", function() {
    let zadanyText = jmeno.value;
    console.log("Ahoj: " + zadanyText);
    jmeno.value = "";
    vysledek.textContent = "Vítej, " + zadanyText;

    setTimeout(function() {
        let vek = prompt("Kolik je ti let?");
        
        if (vek !== null && parseInt(vek) >= 18) {
            window.location.href = "overeniveku.html";
        }
    }, 3000); 
});
// let hrac = {
//     jmeno: "Jeffrey",
//     zivoty: 30,
//     inventory: ["sword", "shield", "potion", "gold"],
//     vypijLektvar: function() {
//         if (this.inventory.includes("potion")) {            
//             this.zivoty += 20;
//             let index = this.inventory.indexOf("potion");
//             this.inventory.splice(index, 1);
//             console.log(this.jmeno + " vypil lektvar a má teď " + this.zivoty + " HP.");
//             console.log("Zbývající inventář: ", this.inventory);
// } else {
//             console.log(this.jmeno + " nemá v inventáři tento item.");
//         }
//     }   
// };

// window.addEventListener("keydown", function(udalost) {
//     if (udalost.key === "h" || udalost.key === "H") {
//         hrac.vypijLektvar();
//     }
// });