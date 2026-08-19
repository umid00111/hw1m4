
// 1. 
function capitalize(str) {
    return str[0].toUpperCase() + str.slice(1).toLowerCase();
}

console.log(capitalize("пРИВЕТ мИР"));


// 2. 
function cleanSpaces(str) {
    return str.trim().replace(/\s+/g, " ");
}

console.log(cleanSpaces("  Hello     world  "));


// 3. 
function compare(str1, str2) {
    return str1.toLowerCase() === str2.toLowerCase();
}

console.log(compare("JavaScript", "javascript"));


// 4. 
function repeatText(text, n) {
    return text.repeat(n);
}

console.log(repeatText("ab", 3));


// 5. 
function replaceDots(str) {
    return str.split(".").join("!");
}

console.log(replaceDots("Привет. Как дела."));


// 6. 
function firstLast(str) {
    if (str.length < 4) {
        return "";
    }

    return str.slice(0, 2) + str.slice(-2);
}

console.log(firstLast("hello"));
console.log(firstLast("hi"));


// 7.
function palindrome(str) {
    let reverse = str.split("").reverse().join("");

    return str === reverse;
}

console.log(palindrome("level"));
console.log(palindrome("java"));


// 8. 
function getDomain(email) {
    return email.split("@")[1];
}

console.log(getDomain("ivan@mail.ru"));


// 9. 
function censor(str) {
    let vowels = "аеёиоуыэюя";

    return str.split("").map(function(letter) {
        if (vowels.includes(letter.toLowerCase())) {
            return "*";
        }

        return letter;
    }).join("");
}

console.log(censor("привет"));


// 10. 
function initials(name) {
    let words = name.split(" ");

    return words[0][0] + "." + words[1][0] + ".";
}

console.log(initials("Иван Петров"));


// 11. 
let date = new Date();

console.log(date.toLocaleDateString("es-US"));