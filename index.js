const lowercaseLetters = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];
const uppercaseLetters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];
const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const specialCharacters = [
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "-",
  "_",
  "=",
  "+",
  "[",
  "]",
  "{",
  "}",
  ";",
  ":",
  "'",
  '"',
  ",",
  ".",
  "<",
  ">",
  "/",
  "?",
  "|",
  "~",
];

const allCharacters = [
  ...lowercaseLetters,
  ...uppercaseLetters,
  ...numbers,
  ...specialCharacters,
];

let helfulMessage = "Check one or more checkboxes";

document.getElementById("generateButton").addEventListener("click", generate);

let displayArea = document.getElementsByClassName("displayArea");

let passLength = document.getElementById("passLength");

function generate() {
  let lowerCaseCheckBox = document.getElementById("lowercase").checked;
  let upperCaseCheckBox = document.getElementById("uppercase").checked;
  let numbersCheckBox = document.getElementById("numbers").checked;
  let symbolsCheckBox = document.getElementById("Symbols").checked;

  if (
    !lowerCaseCheckBox &&
    !upperCaseCheckBox &&
    !numbersCheckBox &&
    !symbolsCheckBox
  ) {
    for (let i = 0; i < displayArea.length; i++) {
      displayArea[i].textContent = helfulMessage;
    }
  } else if (passLength.value < 8) {
    helfulMessage = "Password length must be 8 or more characters";

    for (let i = 0; i < displayArea.length; i++) {
      displayArea[i].textContent = helfulMessage;
    }
  } else {
    if (
      lowerCaseCheckBox &&
      !upperCaseCheckBox &&
      !numbersCheckBox &&
      !symbolsCheckBox
    ) {
      const firstRandomPassword = allRandomPasswordObject.randomLowerCase();
      const secondRandomPassword = allRandomPasswordObject.randomLowerCase();
      displayArea[0].textContent = firstRandomPassword;
      displayArea[1].textContent = secondRandomPassword;
    } else if (
      upperCaseCheckBox &&
      !lowerCaseCheckBox &&
      !numbersCheckBox &&
      !symbolsCheckBox
    ) {
      const firstRandomPassword = allRandomPasswordObject.randomUpperCase();
      const secondRandomPassword = allRandomPasswordObject.randomUpperCase();
      displayArea[0].textContent = firstRandomPassword;
      displayArea[1].textContent = secondRandomPassword;
    } else if (
      numbersCheckBox &&
      !upperCaseCheckBox &&
      !lowerCaseCheckBox &&
      !symbolsCheckBox
    ) {
      const firstRandomPassword = allRandomPasswordObject.randomNumbers();
      const secondRandomPassword = allRandomPasswordObject.randomNumbers();
      displayArea[0].textContent = firstRandomPassword;
      displayArea[1].textContent = secondRandomPassword;
    } else if (
      symbolsCheckBox &&
      !lowerCaseCheckBox &&
      !upperCaseCheckBox &&
      !numbersCheckBox
    ) {
      const firstRandomPassword = allRandomPasswordObject.randomSymbols();
      const secondRandomPassword = allRandomPasswordObject.randomSymbols();
      displayArea[0].textContent = firstRandomPassword;
      displayArea[1].textContent = secondRandomPassword;
    } else if (
      lowerCaseCheckBox &&
      numbersCheckBox &&
      !symbolsCheckBox &&
      !upperCaseCheckBox
    ) {
      const firstRandomPassword = allRandomPasswordObject.numbersAndLowerCase();
      const secondRandomPassword =
        allRandomPasswordObject.numbersAndLowerCase();
      displayArea[0].textContent = firstRandomPassword;
      displayArea[1].textContent = secondRandomPassword;
    } else if (
      upperCaseCheckBox &&
      numbersCheckBox &&
      !symbolsCheckBox &&
      !lowerCaseCheckBox
    ) {
      const firstRandomPassword = allRandomPasswordObject.numbersAndUpperCase();
      const secondRandomPassword =
        allRandomPasswordObject.numbersAndUpperCase();
      displayArea[0].textContent = firstRandomPassword;
      displayArea[1].textContent = secondRandomPassword;
    } else if (
      !upperCaseCheckBox &&
      numbersCheckBox &&
      symbolsCheckBox &&
      !lowerCaseCheckBox
    ) {
      const firstRandomPassword = allRandomPasswordObject.numbersAndSymbols();
      const secondRandomPassword = allRandomPasswordObject.numbersAndSymbols();
      displayArea[0].textContent = firstRandomPassword;
      displayArea[1].textContent = secondRandomPassword;
    } else if (
      upperCaseCheckBox &&
      !numbersCheckBox &&
      !symbolsCheckBox &&
      lowerCaseCheckBox
    ) {
      const firstRandomPassword =
        allRandomPasswordObject.lowerCaseAndUpperCase();
      const secondRandomPassword =
        allRandomPasswordObject.lowerCaseAndUpperCase();
      displayArea[0].textContent = firstRandomPassword;
      displayArea[1].textContent = secondRandomPassword;
    } else if (
      !upperCaseCheckBox &&
      !numbersCheckBox &&
      symbolsCheckBox &&
      lowerCaseCheckBox
    ) {
      const firstRandomPassword = allRandomPasswordObject.lowerCaseAndSymbols();
      const secondRandomPassword =
        allRandomPasswordObject.lowerCaseAndSymbols();
      displayArea[0].textContent = firstRandomPassword;
      displayArea[1].textContent = secondRandomPassword;
    } else if (
      upperCaseCheckBox &&
      !numbersCheckBox &&
      symbolsCheckBox &&
      !lowerCaseCheckBox
    ) {
      const firstRandomPassword = allRandomPasswordObject.symbolsAndUpperCase();
      const secondRandomPassword =
        allRandomPasswordObject.symbolsAndUpperCase();
      displayArea[0].textContent = firstRandomPassword;
      displayArea[1].textContent = secondRandomPassword;
    } else {
      const firstRandomPassword = allRandomPasswordObject.randomCharacters();
      const secondRandomPassword = allRandomPasswordObject.randomCharacters();
      displayArea[0].textContent = firstRandomPassword;
      displayArea[1].textContent = secondRandomPassword;
    }
  }

  //   alert("Mohamed Ali is programming this application");
  // console.log(allRandomPasswordObject.numbersAndSymbols());

  // console.log(document.getElementById("lowercase").checked);
  // console.log(document.getElementById("uppercase").checked);
  // console.log(lowerCaseCheckBox);
  // console.log(upperCaseCheckBox);
  // console.log(numbersCheckBox);
  // console.log(symbolsCheckBox);

  // console.log(passLength.value);
}

// This object's job is to store all of the functions that generate random password.
const allRandomPasswordObject = {
  // This generates all lowercase random password
  randomLowerCase: function () {
    let result = "";
    let theLength = passLength.value;

    for (let i = 0; i < theLength; i++) {
      let randomNum = Math.floor(Math.random() * lowercaseLetters.length);
      result += lowercaseLetters[randomNum];
    }
    return result;
  },

  // -------------------------------------------------------------------------------------
  // This generates all uppercase random password
  randomUpperCase: function () {
    let result = "";
    let theLength = passLength.value;

    for (let i = 0; i < theLength; i++) {
      let randomNum = Math.floor(Math.random() * uppercaseLetters.length);
      result += uppercaseLetters[randomNum];
    }
    return result;
  },

  // -------------------------------------------------------------------------------------
  // This generates all random numbers password
  randomNumbers: function () {
    let result = "";
    let theLength = passLength.value;

    for (let i = 0; i < theLength; i++) {
      let randomNum = Math.floor(Math.random() * numbers.length);
      result += numbers[randomNum];
    }
    return result;
  },

  // -------------------------------------------------------------------------------------
  // This generates all random symboles password
  randomSymbols: function () {
    let result = "";
    let theLength = passLength.value;

    for (let i = 0; i < theLength; i++) {
      let randomNum = Math.floor(Math.random() * specialCharacters.length);
      result += specialCharacters[randomNum];
    }
    return result;
  },

  // -------------------------------------------------------------------------------------
  // This generates random Characters password
  randomCharacters: function () {
    let result = "";
    let theLength = passLength.value;

    for (let i = 0; i < theLength; i++) {
      let randomNum = Math.floor(Math.random() * allCharacters.length);
      result += allCharacters[randomNum];
    }
    return result;
  },

  // -------------------------------------------------------------------------------------
  // This generates a compination of random numbers and lowercase Characters password
  numbersAndLowerCase: function () {
    let array = [];
    let theLength = passLength.value;
    let numbers = allRandomPasswordObject.randomNumbers();
    let lowCases = allRandomPasswordObject.randomLowerCase();
    let i = 0;

    while (array.length < theLength) {
      array.push(numbers[i]);
      array.push(lowCases[i]);
      i++;
    }
    if (theLength < array.length) {
      array.pop();
    }
    return array.join("");
  },

  // -------------------------------------------------------------------------------------
  // This generates a compination of random numbers and symbols Characters password
  numbersAndSymbols: function () {
    let array = [];
    let theLength = passLength.value;
    let numbers = allRandomPasswordObject.randomNumbers();
    let lowCases = allRandomPasswordObject.randomSymbols();
    let i = 0;

    while (array.length < theLength) {
      array.push(numbers[i]);
      array.push(lowCases[i]);
      i++;
    }
    if (theLength < array.length) {
      array.pop();
    }
    return array.join("");
  },

  // -------------------------------------------------------------------------------------
  // This generates a compination of random numbers and uppercase Characters password
  numbersAndUpperCase: function () {
    let array = [];
    let theLength = passLength.value;
    let numbers = allRandomPasswordObject.randomNumbers();
    let lowCases = allRandomPasswordObject.randomUpperCase();
    let i = 0;

    while (array.length < theLength) {
      array.push(numbers[i]);
      array.push(lowCases[i]);
      i++;
    }
    if (theLength < array.length) {
      array.pop();
    }
    return array.join("");
  },

  // -------------------------------------------------------------------------------------
  // This generates a compination of random symbols and lowercase Characters password
  lowerCaseAndSymbols: function () {
    let array = [];
    let theLength = passLength.value;
    let numbers = allRandomPasswordObject.randomLowerCase();
    let lowCases = allRandomPasswordObject.randomSymbols();
    let i = 0;

    while (array.length < theLength) {
      array.push(numbers[i]);
      array.push(lowCases[i]);
      i++;
    }
    if (theLength < array.length) {
      array.pop();
    }
    return array.join("");
  },

  // -------------------------------------------------------------------------------------
  // This generates a compination of random uppercase and lowercase Characters password
  lowerCaseAndUpperCase: function () {
    let array = [];
    let theLength = passLength.value;
    let numbers = allRandomPasswordObject.randomLowerCase();
    let lowCases = allRandomPasswordObject.randomUpperCase();
    let i = 0;

    while (array.length < theLength) {
      array.push(numbers[i]);
      array.push(lowCases[i]);
      i++;
    }
    if (theLength < array.length) {
      array.pop();
    }
    return array.join("");
  },
  // -------------------------------------------------------------------------------------
  // This generates a compination of random symbols and uppercase Characters password
  symbolsAndUpperCase: function () {
    let array = [];
    let theLength = passLength.value;
    let numbers = allRandomPasswordObject.randomSymbols();
    let lowCases = allRandomPasswordObject.randomUpperCase();
    let i = 0;

    while (array.length < theLength) {
      array.push(numbers[i]);
      array.push(lowCases[i]);
      i++;
    }
    if (theLength < array.length) {
      array.pop();
    }
    return array.join("");
  },
};

let buttonOne = document
  .getElementById("first-btn")
  .addEventListener("click", copyPassword);

function copyPassword() {
  let copyText = document.getElementById("displayArea1");

  // Copy the text inside the text field
  navigator.clipboard.writeText(copyText.textContent);

  if (
    copyText.textContent !== "Your random password" &&
    copyText.textContent !== "Check one or more checkboxes" &&
    copyText.textContent !== "Password length must be 8 or more characters"
  )
    // Alert the copied text
    alert("Your Copied random password is: " + copyText.textContent);
}

let buttonTwo = document
  .getElementById("second-btn")
  .addEventListener("click", copyPassword);

function copyPassword() {
  let copyText = document.getElementById("displayArea2");

  // Copy the text inside the text field
  navigator.clipboard.writeText(copyText.textContent);

  if (
    copyText.textContent !== "Your random password" &&
    copyText.textContent !== "Check one or more checkboxes" &&
    copyText.textContent !== "Password length must be 8 or more characters"
  )
    // Alert the copied text
    alert("Your Copied random password is: " + copyText.textContent);
}
