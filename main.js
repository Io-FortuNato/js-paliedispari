const parola = prompt("inserisci una parola");

function isPalindroma(testo) {
testo = testo.toLowerCase();
const inversa = testo.split("").reverse().join("");
return testo === inversa;
}
