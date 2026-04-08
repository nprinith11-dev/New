// // var a = 10
// // var b = 20
// // var add=(a+b)==>{console.log(a+b);}
// // add(30)

// function add(a,b){

//     console.log(a+b);
    
// }add(10,20)


// function add(a,b){
//     var c=a+b
//     console.log(c);
    
// }add(20,40)


// function sub(c,d){
//     console.log(c-d);
    
// }sub(30,20)


// function multi(e,f){
//     var g= e*f
//     console.log(g);
    
// }multi(3,4)



// function div(i,j){
//     console.log(i/j);
// }div(10,5)


// var add=(a,b)=>{console.log(a+b);}
// add(30,40)

// var sub=(c,d)=>{console.log(c-d);}
// sub(25,15)

// var mul=(x,y)=>{console.log(x*y);}
// mul(5,6)


// var div=(x,y)=>{console.log(x/y);}
// div(100,20)



// function big(x){
//     return(x)
// }
// function small(y){
//     console.log(y(50));
    
// }
//  small(big)



//  function box(x,y){
//     z=(x+y)
//     console.log(z);
    
 

//  if (z>50){
//     console.log("z is greater than 50");
    
//  }
//  else{
//     console.log("z is less than 50");
    
//  }} box(30,40)


//  // two values multiply , ans if it is greeater than 100 div by 2 , if it is less than 100 multi by 3


//  function multi(a,b){
//     c=(a*b)
//     console.log(c);

//     if(c>100){
//         d=(c/2)
//         console.log(d);
        
//     }
//     else{
//         e=(c*3)
//     console.log(e);
//     }
// }multi(11,22)



// var a=10
// a+=20
// console.log(a);



// //greater than 25 too hot 
// //greater than 20 hot 
// //greater than 15 moderate
// //greater than 0 cold 
// //greater thsn - too cold

// function aaa(temp){
// if(temp>=25 && temp<=20){
//     console.log("Too Hot");
    
// }
// else if(temp>=20 && temp<=15){
//     console.log("Hot");
    
// }
// else if(temp>=15 && temp<=0){
//     console.log("Moderate");
    
// }
// else if(temp>=0){
//     console.log("Cold");
    
// }
// else {
// console.log("Too Cold");
// }
// }
// aaa(11)


// //print 10 to 0 using for loop

// for(var i=10;i>=0;i--){
//     console.log(i);
//     }

// // string using for loop

// var name="javascript"
// for(var i=0;i<=name.length;i++){
//     console.log(name[i]);
    
// }

// // reverse the string using for loop

// var nam="GNRaj"
// var i=nam.length-1
// for(i;i>=0;i--){
//     console.log(nam[i]);
    
// }

// ///////

// var nam="javascript"
// var c=""
// for(var i=0;i<=nam.length-1;i++){
//     c+=nam[i]
// }
// console.log(c);


// /// While loop
//     //:-"entry level condition checking loop"

// //syntax

// // initialization
// // while(condition){
// //     Code
// //       iteration[inc/dec]
// // }


// //task: reverse


// var count =5
// while(count>=0){
//     console.log(count);
//     count--
// }

// // sum 0 to 10 

// // push

// const mar=["nith","rish","mani"]
// mar.push("GNR")
// console.log(mar);

// //pop

// const marm=["nithi","rishi","manon"]
// marm.pop()
// console.log(marm);

// //splice

// const week=["sunday","monday","wednesday","thursday","friday","sunday"]
// week.splice(2,0,"tuesday")
// week.splice(6,0,"saturday")
// console.log(week);

// //slice

// const sli=["peacock","lion","tiger","giraffee","vulture"]
// const sliced=sli.slice(1,-2)
// console.log(sliced);

// const animals=["lion","tiger","bear","monkey"]
// console.log(animals.slice(1));

// //sort
// //ascending

// const numbe=[9,7,5,3,1,2,4,6,8,10]
// numbe.sort((a,b)=>a-b)
// console.log(numbe);

// //descending


// const numd=[9,7,5,3,1,2,4,6,8,10]
// numd.sort((a,b)=>b-a)
// console.log(numd);


// //Object
//  //Collection of key and value pairs

// //  var obj={
// //     name:"GNRaj",
// //     age:23,
// //     depart:"ECE"

// // }
// // console.log(obj);

// var off=[
//     {
//         Name :"Nithii",
//         Age:23,
//         Domain:"Devops",
//         Exp:2
//     },
//     {
//         Name :"Nii",
//         Age:25,
//         Domain:"Developer",
//         Exp:3
//     },
//     {
//         Name :"Rishi",
//         Age:26,
//         Domain:"Block chain",
//         Exp:4
//     },
//     {
//         Name :"Raj",
//         Age:23,
//         Domain:"Tester",
//         Exp:5
//     }
// ]
// off[3].Name="kishore"
// off[3].Exp=6
// console.log(off[3]);


// ///// only gives keys in output

// const k=Object.keys(obj)
// console.log(k);

// /// only gives pairs in output

// const v=Object.values(obj)
// console.log(v);

// ////

// const val="trendnologies"
// const newval=val.indexof ("0")
// console.log(newval);

// /// 

// const ofc=[                                    // nested array
// {
//     Name :"Nithii",
//         Age:23,
//         Domain:"Devops",
//         Exp:2
//     },
//     {
//         Name :"Nii",
//         Age:25,
//         Domain:"Developer",
//         Exp:3
//     },
//     {
//         Name :"Rishi",
//         Age:26,
//         Domain:"Block chain",
//         Exp:4
//     },
//     {
//         Name :"Raj",
//         Age:23,
//         Domain:"Tester",
//         Exp:5
// }
// ]

// const{Name,Age,Domain,Exp}=ofc[1]
// console.log(Name);
// console.log(Age);
// console.log(Domain);
// console.log(Exp);



// ARRAY DESTRUCTURING 

// FOR METHODS- foreach,forin,forof
   // foreach 
   //syntax: 

        // varname.foreach((value,index,acctualarray)=>)

// const daysarr=["monday","tuesday","wednesday","thursday","friday","saturday"]
// daysarr.forEach((val,idx,accarr)=>console.log(val,idx,accarr));

//forin


// const obj={
//     name:"sakthi",
//     dep:"IT",
//     Exp:3
// }

// for(let x in obj){
//     console.log(x+"=>"+obj[x]);
    

// }

// map
//filter
//reduce

// const num=[1,2,3,4,5,6,7,8,9,10]
// const filt=num.filter((val,idx,accarr)=>val>5)
// console.log(filt);


// const num=[1,2,3,4,5,6,7,8,9,10]
// const filt=num.filter((val,idx,accarr)=>val%2==0)
// console.log(filt);

// const num=[1,2,3,4,5,6,7,8,9,10]
// const filt=num.filter((val,idx,accarr)=>idx%2==0)
// console.log(filt);

// const a="nithish"
// const b="raj"
// console.log(`${a+b} how are you?`);


//call back

// function greet(x){     //parameter
//         x()
//         console.log("Hello World");
        
// }
// function name2(){
//         console.log("Vijay");
        
// }
// greet(name2)


// function task1(a){                 //CALLBACK HELL
//         console.log("Hi");
//         a()
        
// }
// function task2(b){
//         console.log("My Name");
//         b()
// }
// function task3(c){
//         console.log("Is");
//         c()
        
// }

// function task4(){
//         console.log("GNRaj");
        
// }
// task1(()=>{
//         task2(()=>{
//                 task3(()=>{
//                         task4()
//                 })
//         })
// })


// function task1(a){              
//        setTimeout(()=>{
//         console.log("Hello");
//         a()
        
//        },4000)
        
// }
// function task2(b){
//         setTimeout(()=>{
//                 console.log("My Name");
//                 b()
                
//                },2000)
       
// }
// functio task3(c){
//         setTimeout(()=>{
//                 console.log("Is");
                
//         },6000)
// }
        

// function task4(){
//         setTimeout((=>{
//                 console.log("GNRaj");
//          },1000)
        
        
// }
// task1(()=>{
//         task2(()=>{
//                 task3(()=>{
//                         task4()
//                 })
//         })
// })

// var arr=[10,25,67,11,98]
// var max=[0]
// var min=[0]
// for (var i=0;i<5;i++){
//      if(arr[i]>max){
//         max=arr[i]   
//      }else if(arr[i]<Infinity){
//         min=arr[i]
//      }
    
//      console.log(min);
// }

//Promise
//it is an object which manage the asynchronus operation
// it is used to handle the asychronus operation in synchronus way
//it will pass two parameters(resolve or reject)


//kapil mrng wake up 8 am 
//breakfast
//office

function morning(){
        setTimeout(() => {
                console.log("wake up 8 am");
                
        },3000);
}
function breakfast(){
        setTimeout(() => {
                console.log("mrng breakfast");
                
        }, 2000);
}
function work(){
        setTimeout(() => {
               console.log("Office");
                
        }, 1000);
}
