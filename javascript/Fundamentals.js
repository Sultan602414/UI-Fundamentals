console.log("my name is sultan");

//arrays

// var arr=["sultan","haider","wasi shah","rana butt"]
// console.log(arr)
// arr.shift() //removes the first elemnt

// console.log(arr)

// arr.unshift("jalal ") //added at start
// console.log(arr)


//functons and scope 


// k=10;//it is global to use anywhere
// let  x;
// function multiple(){
// let y=20;
// x=y*y;
// console.log(x+" is global")
// }
// multiple();
// //console.log(y);// we are getting error here because it is local variable in a function


// function square(z){

// z=z*z;
// return z;
// }
// console.log(square(5))


//if else 


//     function checker(a){
//         if (a>10){
//             console.log("larger valeu")
//         }else{
//             console.log("smaller valeu")
//         }

//     }
// checker(3);


// switch in js 

// function Switchfunction(val){
//     var answer="";
//     switch(val){
//         case 1:
//             answer="alpha";
//             break;
//         case 2:
//             answer="beta";
//             break;
//         default:
//             answer="kaisy mujhy"
//     }

//     return answer;
// }
// console.log(Switchfunction(9));





//function returning boolean value



// function isLess(a,b){
//     return a<b;
// }
// console.log(isLess(5,4))



//objects in js 

// var testobj={
//     "name":"sultan",
//     "age":19,
//     "gender":"male"
// }

// var name=testobj.name; //accesing object property
// var name=testobj['name']

// testobj['contact']="01212331222" //adding new property
// delete testobj.gender;//deleting 

// console.log(testobj)


//loops

// var myarr=[];
// var i=0;
// while(i<10){
//     myarr.push(i);
//     i++;
// }
// console.log(myarr)



// for(var j=10;j>0;j--){
//     console.log("hi "+j);
// }



//ternary operator 

// function checknumber(num){
// return num>0 ? "positive": num<0 ?"negative": "zero";
// }

// console.log(checknumber(-19))
// console.log(checknumber(19))
// console.log(checknumber(0))




//arrow funtion 

// function sum(a,b){
//     return a+b;
// }


// var sum= (a,b)=>a+b;  //both are same 


// console.log(sum(3,2))




const[z,x]=[11,2,2,3,45,4]
console.log(z,x)
