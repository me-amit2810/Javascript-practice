// =====================
// forEach loop examples
// =====================

// Array of strings
const coding = ["js", "ruby", "java", "python"];

/*
--------------------------------
1️⃣ forEach with normal function
--------------------------------
forEach har element ke liye function call karta hai
*/
coding.forEach(function (item) {
  console.log(item); // array ka ek ek element
});

/*
--------------------------------
2️⃣ forEach with arrow function
--------------------------------
Same kaam, bas modern syntax
*/
coding.forEach((item) => {
  console.log(item);
});

/*
--------------------------------
3️⃣ Separate function pass karna
--------------------------------
forEach function ka reference leta hai
*/
function printMe(item) {
  console.log(item);
}

coding.forEach(printMe);

/*
--------------------------------
4️⃣ item, index, aur full array
--------------------------------
*/
coding.forEach((item, index, arr) => {
  console.log(item);  // current element
  console.log(index); // current index
  console.log(arr);   // poora array
});


// =====================
// Array of Objects
// =====================

const languages = [
  {
    languageName: "javascript",
    languageExtension: "js",
  },
  {
    languageName: "java",
    languageExtension: "java",
  },
  {
    languageName: "c++",
    languageExtension: "cpp",
  },
];

/*
--------------------------------
5️⃣ forEach with objects
--------------------------------
value ek object hota hai
*/
languages.forEach((value) => {
  console.log(value.languageName);       // object ki property
  console.log(value.languageExtension);  // object ki property
});
