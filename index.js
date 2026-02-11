// Oppgave 1
// const x = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
// console.log(x.length)


// Oppgave 2
// function minTekst(tekst) {
//   if (tekst.length === 0) {
//     return "Teksten er tom";
//   } else {
//     return "Teksten er ikke tom";
//   }
// }

// console.log(minTekst(''));            
// console.log(minTekst('67'));


// Oppgave 3
// let tekst = "HELLO WORLD";
// console.log(tekst.indexOf("W"));


// Oppgave 4
// charAt() er eldre og funker i gamle nettlesere.
// at() er nyere og kan bruke negativ indeks.


// Oppgave 5
// slice() kan bruke negative tall
// substring() kan bytte start og slutt
// substr() bruker start og lengde


// Oppgave 6
// let text1 = "Apple, Banana, Kiwi";
// console.log(text1.slice(7, 13));


// Oppgave 7
// let text2 = "Apple, Banana, Kiwi";
// console.log(text2.substring(7, 13));


// Oppgave 8
// let text3 = "Apple, Banana, Kiwi";
// console.log(text3.substr(7, 6));


// Oppgave 9
// let text4 = "Hello World!";
// console.log(text4.toUpperCase());


// Oppgave 10
// let text5 = "Hello World!";
// console.log(text5.toLowerCase());


// Oppgave 11
// Deler tekst til ord
// let text6 = "      Røyken Videregående Skole      ";
// let resultat = text6.trim().split(" ");
// console.log(resultat);


// Oppgave 12
// function erPalindrome(tekst) {
//   let snudd = tekst.split("").reverse().join("");
//   if (tekst == snudd) {
//     return true;
//   }
//   return false;
// }

// console.log(erPalindrome("radar"));
// console.log(erPalindrome("skole"));


// Oppgave 13
// function sorterTekst(tekst) {
//   return tekst.split("").sort().join("");
// }

// console.log(sorterTekst("serdar"));


// Oppgave 14
// function tellBokstav(tekst, bokstav) {
//   let teller = 0;

//   for (let i = 0; i < tekst.length; i++) {
//     if (tekst[i].toLowerCase() == bokstav.toLowerCase()) {
//       teller++;
//     }
//   }
//   return teller;
// }

// console.log(tellBokstav("Welcome to Norge", "o"));
