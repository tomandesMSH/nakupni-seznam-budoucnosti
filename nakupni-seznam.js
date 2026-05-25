let input = document.getElementById("polozka");
let tlacitko = document.getElementById("btn");
let seznam = document.getElementById("seznam");

tlacitko.addEventListener("click", function() {
    let novaPolozka = document.createElement("li");
    novaPolozka.textContent = input.value;

    let btnSmazat = document.createElement("button");
    btnSmazat.textContent = "🗑️";

    btnSmazat.addEventListener("click", function() {
        novaPolozka.remove();
    });

    novaPolozka.appendChild(btnSmazat);
    seznam.appendChild(novaPolozka);
    input.value = "";
});
