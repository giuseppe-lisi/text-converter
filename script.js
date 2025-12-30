// prendo tutti i bottoni che può cliccare l'utente
let btnMai = document.getElementById("mai");
let btnMin = document.getElementById("min");
let btnCap = document.getElementById("cap");
let btnInv = document.getElementById("inv");
let btnAna = document.getElementById("ana");

// prendo i campi dove l'utente inserisce il testo
let userText = document.getElementById("text");

// prendo il campo dove stamperò il risultato
let outputField = document.getElementById("output");

// in base al bottone che ha cliccato compio
// l'operazione che ha richiesto
btnMai.addEventListener("click", (event) => {
    event.preventDefault();
    outputField.innerText = userText.value.toUpperCase();
});

btnMin.addEventListener("click", (event) => {
    event.preventDefault();
    outputField.innerText = userText.value.toLowerCase();
});

btnCap.addEventListener("click", (event) => {
    event.preventDefault();

    const wordsArray = userText.value.split(" ");
    const capitalizedWords = wordsArray.map(
        (word) => word[0].toUpperCase() + word.slice(1)
    );
    outputField.innerText = capitalizedWords.join(" ");
});

btnInv.addEventListener("click", (event) => {
    event.preventDefault();

    const wordsArray = userText.value.split(" ");
    outputField.innerText = wordsArray.reverse().join(" ");
});

btnAna.addEventListener("click", (event) => {
    event.preventDefault();

    const wordsArray = userText.value.split(" ");
    const anagrammedWordsArray = wordsArray.map(word => word.split("").sort(() => Math.random() - 0.5).join(""));
    console.log(anagrammedWordsArray);

    outputField.innerText = anagrammedWordsArray.join(" ");
});
