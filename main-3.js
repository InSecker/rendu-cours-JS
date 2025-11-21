const fruits = ["pomme", "poire", "kiwi"];

// AJOUTER UN ELEMENT AU TABLEAU
fruits.push("fraise");

// RETIRER LE DERNIER ELEMENT DU TABLEAU
fruits.pop();

// SUPPRIMER UNE PARTIE DU TABLEAU
fruits.splice(1, 1);

fruits.forEach(function (fruit) {
    console.log(fruit);
})

/* EXO 3 */
const apples = ["Pomme verte", "Pomme jaune", "Pomme verte", "Pomme jaune", "Pomme verte", "Pomme rouge", "Pomme verte", "Pomme jaune", "Pomme verte", "Pomme jaune", "Pomme pourrie"]

let greenCount = 0;
let yellowCount = 0;
let redCount = 0;

apples.forEach(function (apple) {
    if (apple === "Pomme verte") {
        greenCount++;
    } else if (apple === "Pomme jaune") {
        yellowCount++;
    } else if (apple === "Pomme rouge") {
        redCount++;
    }

    switch (apple) {
        case "Pomme verte":
            greenCount++;
            break;
        case "Pomme jaune":
            yellowCount++;
            break;
        case "Pomme rouge":
            redCount++;
            break;
        default:
            break;
    }
})

console.log("Nombre de pomme vertes", greenCount);
console.log("Nombre de pomme jaunes", yellowCount);
console.log("Nombre de pomme rouge", redCount);


/* EXO 4 */
let person = {
    forname: "Malo",
    age: 20,
    sentMsg: false,
};

let persons = [{
    forname: "Malo",
    age: 9,
    sentMsg: false,
}, {
    forname: "Pierre",
    age: 3,
    sentMsg: false,
}, {
    forname: "Marie",
    age: 12,
    sentMsg: false,
}, {
    forname: "Jacques",
    age: 14,
    sentMsg: false,
}]

let excludeNames = [];

persons.forEach(function (person) {
    if (person.age >= 18) {
        person.sentMsg = true;
    } else {
        excludeNames.push(person.forname);
    }
})

console.log("Tous les messages ont été envoyés, sauf aux personnes mineures suivantes :", excludeNames);
