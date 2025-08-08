// difference between var , const and let.
// var
/* var*/
// it is in older version of JS
// it is function scoped. it means we can use it in the whole function, if it is declare anywhere in the function.
// function q(){
//     for(var i=0;i<5;i++){  // we can use var i anywhere in the function.
//         console.log(i)
// }
// console.log(i)
// }
// q();
// it can be redeclared. it means we can declare it again in the same scope.
// variable add itdelf with window object

// var c=15;




/*cons,let */
// it is in newer version of js
// it is braces scoped. it means we can use it only in the braces where it is declare.
// function p(){
//     for(let i=0;i<5;i++){  // we can use let i only in this for loop
//         console.log(i)
//     }
//         console.log(i)    // this give us an error
// }
// p();
// it can not be redeclared. it means we can not declare it again in the same braces.
// cont and let does not add itself with wibndow object.
// let a;



// ********** browser context and API***************
// browser context
// note*** a function use variable taht is inside it , functions that is inside it but it can 
// not access the child functions variable


// execution context and lexical enviorment
// execution context is the environment in which the code is being executed. we can say it is a container where the functionss 
// code is executed, it contains three things 1- variable, 2- functions 3- lexical enviorment.
// lexical environment is the environment in which the code is being written. it means it is a chat in which written your function
// can access which variable or function . it is a map of variable and function that is in the lexical enviorment.




// **************how to copy reference values in javascipt********
// we can copy the reference value by using spread operator
// let b=[1,2,3,4,5]
// let n=[...b] // it will copy the reference value of b to var n '...' it is called spread operator.

// console.log(n)
// n.pop()

// console.log(n)
// console.log(b)

// copy of object into another object........
// var obj={
//     name:"john",
//     age:25
// }
// var obj2={...obj} // it will copy the reference value of obj to var obj2

// console.log(obj);
// console.log(obj2);



// ***************************** if condition ******************
// truthy and falsy
    // falsy values are false, 0, null, undefined, NaN, document.all , ''
    // truthy values are all other values.
if(7){   // this is the exapmle of truthy values, it will run the if part.
console.log("hello");  
}else{
console.log("hey");
}


// example of falsey value
if(''){   // this is the exapmle of falsey  values, it will run the else part.
    console.log("hello");  
    }else{
    console.log("hey");
    }


// loops for-each , for-in
// forEach () method calls a function once for each element in an array. it works on array.
var arr= [1,2,3,4,5,6,7,8,9,10,11,12];
arr.forEach(function(val){
    console.log(val*2);
})// it didnot change the arrya, it only access the element and perform operetion on it and give the output.

// foin loop
// for loop is used to iterate over a block of code for a specified number of times. ex it is use for iterete over the object.

var obj3={
    name:"shubham",
    age:24,
    city:"patna"
}

// ex forin loop
for(var val in obj3){
    console.log(val ,':', obj3[val]);
}


// call back functions...
// callback functions are the functions that are passed as an argument to other functions. it is used to
// perform some operation after some time or after some event. kuch der badh chalane ke leye use hota hai.
setTimeout(function(){
console.log("i came backe after 5 sec");
}, 5000)

// first class function- first class function is use as value. we can use functions as a value in a variable, we can pass it as an argument to another function, we can return it
// from a function, we can store it in an array or an object. it is a function
// ex of first class function
function firstClassFunction(){
    console.log("i am first class function");
    }
    var o=firstClassFunction;
//    o() // it will print "i am first class function" in console. i can also pass o as a argument to other function.
function dre(val){
    val();
}
dre(o);//
   

   function abcd(a){
    a();
   }

   abcd(function(){
    console.log("i am first class function");
   })


   // array behind the scenes in javascript.........
   var array=[1,1,2,4,5,6,7,8]
   array[-9]=5;
   console.log(array)