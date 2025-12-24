/******************************************************************************************
 🔹 JAVASCRIPT CORE CONCEPTS — CLEAN & DISCIPLINED NOTES 
 
******************************************************************************************/

/******************************************************************************************
 TOPIC 1: var, let, const (Line-by-Line Comparison)
******************************************************************************************/

/*
----------------------------------
1️⃣ var
----------------------------------
- Old JavaScript (ES5) ka part hai.
- Declaration possible:
    var a;
- Initialization possible:
    var a = 10;
- Redeclaration allowed (problem create karta hai):
    var a = 13;
    var a = 20;   // ❌ error nahi aata

- Scope issue:
  - var function-scoped hota hai
  - block { } ko ignore karta hai

- Browser me window object ka part ban jata hai
  isliye accidental overwrite ka risk hota hai
*/

// Example:
/*
if (true) {
    var x = 10;
}
console.log(x); // 10 (block scope follow nahi karta)
*/

// Extra Point:
// Isi wajah se modern JS me var use avoid kiya jata hai


/*
----------------------------------
2️⃣ let
----------------------------------
- ES6 me introduce hua
- Redeclaration allowed nahi
- Reassignment allowed
- Block-scoped hota hai
- Window object me add nahi hota (safe)
*/

// Example:
/*
let a = 12;
a = 20;     // ✔ allowed
let a = 30; // ❌ error
*/


/*
----------------------------------
3️⃣ const
----------------------------------
- Constant values ke liye use hota hai
- Declaration + initialization same line me zaroori
- Block-scoped hota hai
- Reassignment & redeclaration dono allowed nahi
*/

// Example:
/*
const a = 10; // ✔ correct
const b;     // ❌ error
*/


/*
----------------------------------
var vs let vs const (Summary)
----------------------------------

Feature        | var      | let   | const
-------------- | -------- | ----- | -----
Redeclare     | ✔        | ❌    | ❌
Reassign      | ✔        | ✔     | ❌
Scope         | Function | Block | Block
Window object | ✔        | ❌    | ❌
*/



/******************************************************************************************
 TOPIC 2: Scope (Global, Function, Block)
******************************************************************************************/

/*
----------------------------------
1️⃣ Global Scope
----------------------------------
- Variable poore program me accessible hota hai
*/

// Example:
/*
var g = 12;
*/


/*
----------------------------------
2️⃣ Function Scope
----------------------------------
- Sirf function ke andar hi accessible
*/

// Example:
/*
function demo() {
    var x = 10;
}
console.log(x); // ❌ error
*/


/*
----------------------------------
3️⃣ Block Scope
----------------------------------
- { } ke andar define kiya gaya variable
- let aur const block scope follow karte hain
- var block scope ignore karta hai
*/

// Example:
/*
{
  let a = 10;
  const b = 20;
}
console.log(a, b); // ❌ error
*/



/******************************************************************************************
 TOPIC 3: Reassignment vs Redeclaration
******************************************************************************************/

/*
----------------------------------
Reassignment (value change)
----------------------------------
*/

// Example:
/*
let a = 12;
a = 32; // ✔ allowed
*/


/*
----------------------------------
Redeclaration (same name se fir declare)
----------------------------------
- Sirf var me allowed
*/

// Example:
/*
var a = 12;
var a = 50; // ✔ allowed

let b = 10;
let b = 20; // ❌ error
*/



/******************************************************************************************
 TOPIC 4: Temporal Dead Zone (TDZ)
******************************************************************************************/

/*
TDZ ka matlab:
- JS ko pata hota hai variable exist karta hai
- lekin jab tak actual declaration execute nahi hota
  tab tak value access nahi kar sakte

- Sirf let aur const me hota hai
*/

// Example:
/*
console.log(a); // ❌ ReferenceError (TDZ)
let a = 12;
*/

// Var me TDZ nahi hota:
/*
console.log(b); // undefined
var b = 10;
*/



/******************************************************************************************
 TOPIC 5: Data Types
******************************************************************************************/

/*
JS me data types ka matlab hota hai
data kis type ka hai
*/


/*
----------------------------------
1️⃣ Primitive Data Types
----------------------------------
- Copy milti hai (real copy)
- Independent hote hain

Types:
string, number, boolean, null,
undefined, symbol, bigint
*/

// Example:
/*
let a = 12;
let b = a;
a = a + 2;

console.log(a); // 14
console.log(b); // 12
*/


/*
----------------------------------
2️⃣ Reference Data Types
----------------------------------
- Real copy nahi milti
- Reference milta hai

Types:
Array, Object, Function
*/

// Example (Array):
/*
let a = [1,2,3];
let b = a;

b.push(4);
console.log(a); // [1,2,3,4]
*/


// Example (Object):
/*
let obj1 = { name: "harsh" };
let obj2 = obj1;

obj2.name = "harshita";
console.log(obj1.name); // harshita
*/



/******************************************************************************************
 TOPIC 6: String, Number, Boolean, Null, Undefined
******************************************************************************************/

/*
Strings:
'', "", ``

Numbers:
12, 12.5

Boolean:
true, false

Null:
- Janboojh kar value empty rakhi

Undefined:
- Variable declared but value assign nahi
*/



/******************************************************************************************
 TOPIC 7: Symbol & BigInt
******************************************************************************************/

/*
Symbol:
- Unique & immutable value banata hai
- Library conflicts se bachata hai
*/

// Example:
/*
let u1 = Symbol("uid");
let u2 = Symbol("uid");

console.log(u1 === u2); // false
*/


/*
BigInt:
- Bahut badi value store karne ke liye
*/

// Example:
/*
let big = 9007199254740991n;
*/



/******************************************************************************************
 TOPIC 8: Dynamic Typing
******************************************************************************************/

/*
JS dynamically typed language hai
- Same variable different types ki value rakh sakta hai
*/

// Example:
/*
let a = 10;
a = "hello";
a = true;
*/



/******************************************************************************************
 TOPIC 9: typeof & Quirks
******************************************************************************************/

/*
typeof se value ka type pata chalta hai

Important quirks:
typeof NaN   -> number
typeof null  -> object (JS bug)
*/

// Example:
/*
typeof 12;        // number
typeof "hello";   // string
typeof null;      // object
*/



/******************************************************************************************
 TOPIC 10: Type Coercion
******************************************************************************************/

/*
JS automatically type convert kar deta hai
*/

// Example:
/*
"5" + 1; // "51"  (concatenation)
"5" - 1; // 4     (number conversion)
*/



/******************************************************************************************
 TOPIC 11: Truthy & Falsy
******************************************************************************************/

/*
Falsy values:
false, 0, "", null, undefined, NaN, document.all

Baaki sab truthy hote hain
*/

// Example:
/*
!!0;    // false
!!12;   // true
!!-1;   // true
*/

/******************************************************************************************
TOPIC 12: Types of Operators in JavaScript
******************************************************************************************/

/*
Types of Operators:
1. Arithmetic
2. Comparison
3. Logical
4. Assignment
5. Unary
6. Ternary
*/


/******************************************************************************************
1. Arithmetic Operators
******************************************************************************************/

/*
Used for mathematical operations.

+   Addition
-   Subtraction
*   Multiplication
/   Division
%   Modulus (remainder)
**  Exponentiation (power)

Examples:
1 + 2;            // 3
"ha" + "rsh";     // "harsh" (string concatenation)
12 - 2;           // 10
2 * 3;            // 6
12 / 2;           // 6 (quotient)
12 % 5;           // 2 (remainder)
2 ** 3;           // 8 (2 power 3)
*/


/******************************************************************************************
2. Comparison Operators
******************************************************************************************/

/*
Used to compare Left Hand Side (LHS) and Right Hand Side (RHS).

=     Assignment operator (value store karta hai)
==    Loose comparison (datatype check nahi karta)
===   Strict comparison (value + datatype dono check karta)
!=    Loose not equal
!==   Strict not equal
>     Greater than
<     Less than
>=    Greater than or equal to
<=    Less than or equal to

Examples:
12 == "12";       // true
12 === "12";      // false
12 != "12";       // false
12 !== "12";      // true
*/


/******************************************************************************************
3. Assignment Operators
******************************************************************************************/

/*
Used to assign values with operations.

Example:
let a = 12;

a += 3;   // a = a + 3
a -= 11;  // a = a - 11
a *= 2;   // a = a * 2
a /= 2;   // a = a / 2
a %= 3;   // a = a % 3
*/


/******************************************************************************************
4. Logical Operators
******************************************************************************************/

/*
Used to combine conditions.

&&  AND  → dono condition true honi chahiye
||  OR   → koi ek condition true ho
!   NOT  → true ko false aur false ko true bana deta hai

Examples:
true && false;    // false
true || false;    // true
!true;            // false
*/


/******************************************************************************************
5. Unary Operators
******************************************************************************************/

/*
Single operand par kaam karta hai.

+"5";        // string → number
+"harsh";    // NaN

-5;          // negative value

!true;       // false
!false;      // true

typeof 5;          // "number"
typeof "harsh";    // "string"

Increment / Decrement
++  Pre-increment / Post-increment
--  Pre-decrement / Post-decrement
*/


/******************************************************************************************
6. Ternary Operator
******************************************************************************************/

/*
Short form of if-else.

Syntax:
condition ? truePart : falsePart

Example:
12 > 13 ? console.log("true") : console.log("false");
*/


/******************************************************************************************
TOPIC 13: Control Flow
******************************************************************************************/

/*
Control Flow decide karta hai ki code ka kaunsa part execute hoga.
*/


/******************************************************************************************
1. if / else / else-if
******************************************************************************************/

/*
if (condition) {
  // runs when condition is true
} else {
  // runs when condition is false
}

Multiple conditions ke liye else-if use hota hai:

if (condition1) {
}
else if (condition2) {
}
else if (condition3) {
}
else {
}
*/


/******************************************************************************************
2. switch case
******************************************************************************************/

/*
switch (value) {
  case 1:
    console.log("One");
    break;

  case 2:
    console.log("Two");
    break;

  case 3:
    console.log("Three");
    break;

  default:
    console.log("No match");
}
*/


/******************************************************************************************
3. Early Return Pattern
******************************************************************************************/

/*
Function me condition fail hote hi return kar dete hain.

Example:
function checkMarks(marks) {
  if (marks < 90) return "Grade B";
  if (marks < 95) return "Grade A";
  return "Grade A+";
}
*/


/******************************************************************************************
TOPIC 14: Loops
******************************************************************************************/

/*
Loops repetition ke liye use hote hain.
*/


/******************************************************************************************
1. for loop
******************************************************************************************/

/*
for (let i = 1; i <= 100; i++) {
  console.log(i);
}
*/


/******************************************************************************************
2. while loop
******************************************************************************************/

/*
let i = 1;
while (i <= 32) {
  console.log(i);
  i++;
}
*/


/******************************************************************************************
3. do-while loop
******************************************************************************************/

/*
let j = 1;
do {
  console.log(j);
  j++;
} while (j < 20);
*/


/******************************************************************************************
Loop Control Statements
******************************************************************************************/

/*
break     → loop ko turant stop kar deta hai
continue  → current iteration skip karke next par chala jata hai
*/





/******************************************************************************************
TOPIC 15: Functions
******************************************************************************************/

/*
What is a function?

A function in JavaScript is a reusable block of code designed to
perform a specific task. It helps in code reuse, readability,
and maintainability.
*/


/*
How to create a function?

Syntax:
function function_name(){
  // code
}
*/


/*
Another method to create a function (Function Expression):

let fnc = function(){
  // code
}

// Isme `fnc` variable ka naam hi function ka naam hota hai
// Normal function ki tarah hi call hota hai
*/


/*
How to call a function?

function_name();
*/


/*
Example of function:

function abcd(){
  // yeh function declaration hai
  // poora block function statement hota hai
}

// Agar is function ko kisi variable me store kar dete hain
// toh yeh function expression ban jata hai
*/


/*
Example:

let fnc = abcd;
*/


/*
Arrow Function (Fat Arrow Function):

()=>{
  // code
}

// Isko bhi variable me store kar sakte hain
*/


/*
Example of arrow function stored in variable:

let fnc = () => {
  // storing in variable
}
*/


/*
Parameters and Arguments:

Parameter → function banate time jo value receive hoti hai
Argument  → function call karte time jo value pass hoti hai
*/


/*
Example:

function print(v1){
  // v1 ek parameter hai (user name ya koi bhi value)
  console.log(`hello ${v1}`); // dynamic value
}

print(dev);  // argument pass kiya
print(ved);
*/


/*
Example of passing one or more values:

function add(v1, v2){
  console.log(v1 + v2);
}

add(1, 2);


/******************************************************************************************
Default, Rest and Spread Parameters
******************************************************************************************/

/*
DEFAULT PARAMETERS:

Isme value pehle se set hoti hai jo developer decide karta hai.
Agar user function call karte time value na de,
toh NaN ya undefined jaise unexpected errors se bachne ke liye
default parameters use hote hain.

Example:
*/

 /*
function add(v1 = 0, v2 = 0){
  console.log(v1 + v2);
}

add(1, 2);
*/


/******************************************************************************************
REST PARAMETERS
******************************************************************************************/

/*
Jab arguments bahut zyada ho aur har ek ke liye alag-alag
parameters banana possible na ho, tab rest parameter use karte hain.

(...) ko:
- Function ke parameter area me use kare → REST parameter
- Array ya Object ke saath use kare → SPREAD operator

Example:
*/

/*
function abcd(...val){
  console.log(val);
}

abcd(1,2,3,4,5,6,7,8,9);
*/


/******************************************************************************************
Return Value and Early Return
******************************************************************************************/

/*
Return ka matlab:
Function jahan se call hua tha, waha value wapas bhejna.
Return hamesha function ke andar se hota hai.

Example:
*/

/*
function abcd(v){
  return 12 + v;
}

let val = abcd(35);
console.log(val);
*/


/******************************************************************************************
First Class Functions
******************************************************************************************/

/*
JavaScript me first class functions exist karte hain.
Iska matlab:
- Function ko value ki tarah treat kar sakte hain
- Variable me store kar sakte hain
- Function ko argument ke roop me pass kar sakte hain

Example:
*/

/*
function abcd(val){
  val();
}

abcd(function(){   // anonymous function
  console.log("hello");
});
*/


/******************************************************************************************
Higher Order Functions
******************************************************************************************/

/*
Aise function jo:
- kisi function ko argument ke roop me accept kare
- ya kisi function ko return kare

Example:
*/

/*
function abcd(val){
  // yeh higher order function hai
}

abcd(function(){
});
*/


/******************************************************************************************
Pure vs Impure Functions
******************************************************************************************/

/*
PURE FUNCTION:
Jo function bahar ki kisi value ko modify nahi karta.
Same input → same output.

Example:
*/

/*
let a = 12;
function abcd(){
  console.log("hello");
}
*/


/*
IMPURE FUNCTION:
Jo function bahar ki value ko change karta hai.

Example:
*/

/*
let a = 12;
function hui(){
  a++;
}
*/


/******************************************************************************************
Closure
******************************************************************************************/

/*
Closure:
Ek function jo kisi aur function ko return kare
aur return hone wala function apne parent function
ke variables ka use kare.

Example:
*/

/*
function abcd(){
  let a = 12;
  return function(){
    console.log(a);
  }
}
*/


/******************************************************************************************
Lexical Scoping
******************************************************************************************/

/*
Lexical Scoping ka matlab:
Function ke andar jo variables define hote hain
wo sirf apne scope ke andar hi accessible hote hain.

Example:
*/

/*
function abcd(){
  let a = 12;
  function defg(){
    let b = 13;
    function ghij(){
      let c = 12;
    }
  }
}
*/


/******************************************************************************************
IIFE (Immediately Invoked Function Expression)
******************************************************************************************/

/*
Isme function ko turant banaya aur turant call kar diya jata hai.
Isse alag se call karne ki zarurat nahi hoti.

Example:
*/

/*
(function(){
  console.log("hello");
})();
isme hum private varible bana skte example:
(function(){
  const password="secret password";
  console.log(password);
})();
console.log(password);//yaha pr error ayega mtlb kevel function ke under hi accesiable hi yeah 
*/


/******************************************************************************************
TOPIC 16: Array and Objects
******************************************************************************************/

/*
Array 

example:creating array :
let marks=[10,40,52,37,92];

acessing array elements using index of that element:
marks[0]; //output will be 10
marks[4]; //output will be 91

if we enetr any value which not in the array then will rewarded as undefined 

another method to create an array is :
let arr= new Array();//but ussaly we use above 

changing element by acessing its index
let arr=[1,2,3,4,5];
arr[2]=12;//this with change the elemnt present on 2nd index of this array 

some methods:
let arr=[1,2,3,4,5];

1.arr.push(7000);//this will add a new value after 5 in array
2.arr.pop();//this will remove the last element of array 
3.arr.shift();//this remove the first value of array 
4.arr.unshift(0);//this is add value in starting 

5.arr.splice(2,1);
//first value tell method on which place we have to remove value and second one will remove how many value we have to remove  
//if we write arr.splice(2,2); then it will remove two value starting from second index.

6.let newarr=arr.slice(2,1);
//slice hume ek copy deta hi jise hum kisi variable me store kr ske.
//yeah bhi splice ki traha kam krta hum bus hame ek new copy deta hi .

7.arr.reverse();//used to reverse array 

8.arr.sort(function(a,b){
  return a-b;
});
//yeah hamesga function accept krta hi 
//a-b likha toh yeah accessending order me arrray millega 
//aagr hum b-a likhe toh yeah descending me sort hojyega.

sort,map,filter,reduce,foreach yeah sab ek function accept krte hi 
mainly sort ke chord kr hum sab me ek value use krte hi 

example:1.forEach
let arr=[11,62,3,4,25];
arr.forEach(function(val){
  console.log(val+5)
})
//sari valure retuen krdega +5 ke sath 
//yeah foreach hr value ke liye function chala tha hi 

example:Map:
yeah sirf tab use krna hi jab hume ek naya array bana hi 
hume pichle array ke data ke basis pr.

jab bhi hume koi aisa case dikh jaye ki array se ek new array banega 
and wo new array kuch value ko rkhega tab map lagega.

map ko create krne ke liye sab se phele dimag me ek blank array bana loo.

let newarr=arr.map(function(val){
  retrun 12;
})
//yeah sab me 12 return krega jaise ki humne code me likha hi 
//agar kuch return kr toh undefined millega.

example:filter:
yeah purne member se kuch naya member array me lata hi 

let arr=[1,2,3,4,5,6,7,8];
arr.filter(function(val){
  if(val>4)
    return true;
})
//true ka mtlb yeah value new array me jayegi 
//jaise is case me kevel woh value jayegi jo 4 se badi hi 

reduce:
ek array se ek array banne bade array ko reduce krdena ek value me 

let arr=[1,2,3,4,5,6,7,8];
let ans=arr.reduce(function(accumaltor,val){
  return accumaltor+val;
},0);

find:
let arr=[
  {id:1,key:1},
  {id:2,key:2},
  {id:3,key:1}
];

let va=arr.fnd(function(val){
  return val.key ===1; 
});

some:
example:
let arr=[10,30,32,90];
let any = arr.some(function(val){
  return val>85;
});

every:
let arr=[10,30,32,90];
let eve = arr.every(function(val){
  return val>5;
});

*/
/*


Destructuring:
Destructuring JavaScript ka ek feature hai jiska use karke hum
array ya object ke andar ki values ko easily alag-alag variables
me nikaal sakte hain, bina manually index ya key use kiye.

========================
Array Destructuring
========================
Example:
let arr = [1, 2, 3, 4, 5];

// first aur second value nikaalna
let [a, b] = arr;
// a = 1
// b = 2

// agar beech ki value skip karni ho
let [x, y, , z] = arr;
// x = 1
// y = 2
// (3 skip ho gaya)
// z = 4

========================
Object Destructuring
========================
Example:
let obj = {
  name: "Dev",
  age: 20,
  city: "Mathura"
};

// object se values nikaalna
let { name, age } = obj;
// name = "Dev"
// age = 20

// alag variable name dena
let { city: place } = obj;
// place = "Mathura"

========================
Summary
========================
- Destructuring se code short aur readable ho jata hai
- Array me order matter karta hai
- Object me key ka naam matter karta hai
*/


/******************************************************************************************
 END OF NOTES
******************************************************************************************/

