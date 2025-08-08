
// // hoisting means to use varialble before itd declaration
// // ex-
// console.log(f)
// var f=10;

// // ***************primitive and referenc**************

// // **********primitive data type
// // 1. number
// // 2. string
// // 3. boolean
// // 4. null
// // 5. undefined
// // 6. symbol
// // 7. bigInt
// //*********** */ reference data type
// // 1. array
// // 2. object
// // 3. function

// var a=123;// primitive type
// var b= a;
// console.log(b)

// var c=[1,2,3,4] // reference type
// var d=c;
// console.log(c)
// console.log(d)

// /********************* conditionals */
// /* if else , else-if     switch case */
//  var a=15;
//  var b=10;
//  if(a>b){
//     console.log("a is greater than b");
//  }else if(a==b){
//     console.log("a is equal to b");
//  }else{
//     console.log("a is smaller than b");
//  }
// // ************* loops in javascript*************
// // 1. for
// // 2. while
// // 3. do-while
// // 4. for-in
// // 5. for-of
// // 6. for-each
// // *********** for loop ***********
// // syntax
// // for(initialization;condition;increment/decrement)
// // {
// //     // code to be executed
// // }
// // *********** while loop ***********
// // syntax
// // while(condition)
// // {
// //     // code to be executed
// // }
// // *********** do-while loop ***********
// // syntax
// // do{
// //     // code to be executed
// // }
// // while(condition);
// // *********** for-in loop ***********
// // syntax
// // for(key in object)
// // {
// //     // code to be executed
// // }
// // *********** for-of loop ***********
// // syntax
// // for(value of iterable)
// // {
// //     // code to be executed
// // }
// // *********** for-each loop ***********
// // syntax
// // for(value of iterable)
// // {
// //     // code to be executed
// // }


// for(var i=0;i<30;i++){
//     console.log(i);
// }
// var a=0;
// while ( a<30) {
//     console.log(a);
//     a++;
// }

// //**************** */ fuctions in javascript********
// // *********** function ***********
// // syntax
// // function function_name(parameters)
// // {
// //  block of code
// // }
// // *********** function expression ***********
// // syntax
// // var function_name = function(parameters)
// // {
// //  block of code
// // }
// function abc()
// {
// var a=2;
// console.log(a);
// }

// abc();
//  function table(f) {// function decleration and definition
//     for (var i = 0; i <= 10; i++) {
//         console.log(f*i);

//     }
    
//  }
//  table(5);// this is finction calling
// //  arguments = value at the tiome of function calling
// // parameter = value or variables   at the time of function decleration or defining

// //************arrya in javascript********** */
// // *********** array ***********
// // syntax
// // var array_name = new Array(element0, element1, element2, elementN);
// // var array_name = [element0, element1, element2, elementN];
// // *********** array methods ***********
// // syntax
// // array_name.method_name();
// // *********** array methods ***********
// // push() : add element at the end of array
// // pop() : remove element from the end of array
// // shift() : remove element from the start of array
// // unshift() : add element at the start of array
// // indexOf() : find the index of element in array
// // splice() : remove or add element at the specified index simply it work on range value, we have to give how many no of element to be removed.
// var arr = [1, 2, 3, 4, 5];
// console.log(arr);
// // ******* object in javascript****
// // *********** object ***********
// // syntax
// // var object_name = {key1: value1, key2: value2,}
// var x={}// this is called a blank object
// var y={
//     name:"sachin",
//     age:25,
//     address:{
//         city:"mumbai",
//         state:"maharashtra",
//         country:"india"
//         }
// }

//  console.log(y)

//  if there is function on a object that's calle method. EG-
var car= {
    brand : "swift",
    color : "white",
    speed: function(){ 
    return 120;
    },
     milage:"20.2kmpl"


};
console.log(car)