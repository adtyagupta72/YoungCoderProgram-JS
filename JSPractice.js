// console.log("Hello SkillVerse!")

//console.log() print anything (message, data, value....) on console/terminal window

// console.log("Darsh Agrawal, Is a good boy!")
// console.log("Jivitesh Agrawal, is a smart boy!")

//How to run/execute a javascript file
//1. Go to terminal
//2. type command: node filename.js
//Example: node JSPractice.js

/*
************************* - 1
*                       * - 2
*      Adtya Gupta      * - 3
*                       * - 4
************************* - 5
*/

// console.log("*************************")
// console.log("*                       *")
// console.log("*      Adtya Gupta      *")
// console.log("*                       *")
// console.log("*************************")

/*
Human - Hindi, English, Marathi, Sanskrit
Language - English
    Letters - A, B, C, D......Z
    Words - Cat, Walk, Hi, Hello.... - Dictionary
    Sentence Rules - I am going home, How are you?, Food is eating me.....
    Meaning - Valid

Computer - Machine language
    Letters - 1, 0
    Words - 1101100010, 0001010011....
    Sentance rules - Syntax
    Meaning - Semantic - 5 + 2 (correct),  2 = 3


*/

// 1. Console.log
// 2. Variables 
// 3. Data Types

//"abc..." - String
// Yes / No - Boolean - Decision making
// 1, 2, 999 - Numbers
    // 12 - Integer (without decimal)
    //12.12 - Float (with decimal)

// let name = "Adtya Gupta"
// // name is a variable with String data type with value Adtya Gupta in it!

// let num = 12
// // num is a variable with integer number data type with 12 value in it

// let num1 = 12.12
// // num1 is a variable with float number data type with 12.12 value in it

// let isDone = true
// // isDone is a variable with Boolean data type with true value in it

// let number1         = 10    
// //declaration & Initialisation

// let number2 = 20

// let sum = number1 + number2

// console.log(sum)

//4. Operators

//operand1 operator operand2 => result return
// +, -, *, /, % (Modulus - return the remainder after division)
// < - Less then => 5 < 7
// > - greater then => 8 > 5 
// = - assignment => num = 5 => 5 is assigned to num
// == - equality => returns true / false => num == 5 => true | num == 7 => false
// <= - less then equals to => num <= 6 => true | num <= 5 => true | num <= 4 => false
// >= - greater then equals => num >= 4 => true | num >= 5 => true | num >= 7 => false


// console.log( 5 + 10 )
// console.log(10 - 5)
// console.log(2 * 5)
// console.log(10/2)
// console.log(15 % 7)

// let num1 = 5
// let num2 = 10
// let result = num1 + num2
// console.log(result)

// num1 = 5
// num2 = 10
// result = num1 - num2
// console.log(result)

// num1 = 5
// num2 = 10
// result = num1 * num2
// console.log(result)


// num1 = 5
// num2 = 10
// result = num1 / num2
// console.log(result)


// num1 = 5
// num2 = 10
// result = num1 % num2
// console.log(result)

// let num = 5
// let result = false

// result = num < 4
// result = num > 4
// result = num > 6
// result = num == 6
// result = num == 5
// result = num <= 6
// result = num <= 5
// result = num <= 4
// result = num >= 6
// result = num >= 5
// result = num >= 4
// console.log(result)

// let buyBiscuit = true

// if(buyBiscuit)
//     console.log("I have to buy some biscuits!")
// else
//     console.log("I don't have to buy biscuits!")

// let age = 16
// //console.log(age > 17)
// if(age > 17)
// {
//     console.log("A")
// }
// else if(age < 18)
// {
//     console.log("B")
// }
// else if(age < 10)
// {
//     console.log("C")
// }
// else
// {
//     console.log("D")
// }
// if
// if-else
// if-else-if
// nested if

// let holiday = false
// let sunny = false

// if(holiday == true)
// {
//     if(sunny == true)
//         console.log("Have a sunny holiday!")
//     else
//         console.log("Have a good holiday!")
// }
// else
// {
//     if(sunny == true)
//     {
//         console.log("Go to school with an umbrella!")
//     }
//     else
//         console.log("Go to School!")
// }

// =   => Assignment operator => assign
// ==  => equality operator => check if value is equal
// === => Strict equality operator => check if value and type is equal

// let a = 10
/*
a's value => 10
a's type => number
*/

// let b = "10"
// b's value => "20"
// b's type => String

// console.log(a == 10)
// console.log(a === 10)
// console.log(a == "10")  
// console.log(a === "10")
// console.log(a === b)
//          start       start of itteration     end of itteration
// for( initialisation; condition;          step - increment / decrement )
// {
//     execute
// }

// for(let count = 1; count <= 3; count = count + 1)
// {
//     console.log("-------------------------")
//     console.log("Running, count = ", count)
//     console.log("-------------------------")
// }
/*
initialisation  count => 1
condition check count => 1 => t
execute the body
step            count => 2
condition check count => 2 => t
execute the body
step            count => 3
condition check count => 3 => t
execute the body
step            count => 4
condition check count => 4 => f

*/

/*
count = 100               //Initialisation
count >= 0            //Condition => true
-----------------------------
Pick Cycle
Travle to the destination
Pick up the parcel
Return to the source
Place the parcel at correct Place
-----------------------------
Count++ => count = count + 1        //Increment / decrement
count--

======================
For loop syntax
for( A ; B ; C )
A = Inisitalisation
B = Condition
C = Increment / Decrement

for(initialisation; condition; increment/decrement)
{
    //code / work
}

Step 1 -> Initialisation
    |
Step 2 -> Condition if true
    |
Step 3 -> execute code
    |
Step 4 -> Increment / Decrement -> go to Step 2
*/

// for( ; ; )

// for( let count = 0 ; count <= 1000 ; count++ )
// {
//     console.log("Count: ", count)
// }

// for( let count = 1000; count >= 0; count-- )
// {
//     console.log("Count: ", count)
// }

/*

**********
**********
**********
**********
**********
**********
**********
**********
**********
**********
*/

// for( let count = 0; count < 10; count++)
// {
//     console.log("**********")
// }

/*
*
**
***
****
*****
******
*******
********
*********
rows = 9
Max stars = 9
*/

// for(let count = 0; count < 9; count++)
// {
//     let str = ""
//     for(let count1 = 0; count1 < count+1; count1++)
//         str += "*"

//     console.log(str)
// }

/*
count   0   1   2
count1  0   1   2
***
*/

// let days = 1
// let grain = 1
// while(grain < 1000)
// {
//     days++
//     grain = grain * 2
// }
// console.log(`Sum of 12 and 13 is ${12+13}`)
// console.log(`Grain: ${grain}, Days: ${days}`)
/*
days    0,1,2,3,4,5,.......,X,X+1
grain   1,2,4,8,16,32.....512,1024*/
//A pump adds 15 litres every minute. How many minutes until the 100-litre tank is full?

// let water = 0
// let minutes = 0
// while(water < 100)
// {
//     water = water + 15
//     minutes++
// }
// console.log(`Tank of 100 liters will be filled by ${water} Liters in ${minutes} Minutes!`)

// Do While loop

// let n = 10
// while(n < 5) 
// {
//   console.log("while loop:", n);    // never runs
// }

// do 
// {
//   console.log("do...while loop:", n); // runs once, THEN checks
// } 
// while(n < 5)

// let score = 5
// do {
//   score = score * 2
//   console.log("Score:", score)
// }
// while (score < 50)


for(let n = 1; n < 9; n++)
{
    if(n == 3)
        continue
    else
        console.log("Crossing the stone:", n)
    if(n == 6)
        break
}
