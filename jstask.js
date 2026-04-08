// function a(temp){
//     if(temp>=25 && temp<=20){
//         console.log("Too Hot");
        
//     }
//     else if(temp>=20 && temp<=15){
//         console.log("Hot");
        
//     }
//     else if(temp>=15 && temp<=0){
//         console.log("Moderate");
        
//     }
//     else if(temp>=0){
//         console.log("Cold");
        
//     }
//     else {
//     console.log("Too Cold");
//     }
//     }
//     a(11)
    

//     var nam="javascript"
// var c=""
// for(var i=0;i<=nam.length-1;i++){
//     c+=nam[i]

//     console.log(c);
// }



// var nam="GNRaj"
// var i=nam.length-1
// for(i;i>=0;i--){
//     console.log(nam[i]);
    
// }


// var count =5
// while(count>=0){
//     console.log(count);
//     count--
// }

// // sum 0 to 10

// // let dosum=0
// // do{
// //     console.log(dosum=10);
// //     dosum++
    
// // }while(dosum<=10)



//     const animals=["lion","tiger","bear","monkey"]
// console.log(animals.slice(3));


// const sli=["peacock","lion","tiger","giraffee","vulture"]
// const sliced=sli.slice(1,-2)
// console.log(sliced);



// var obj={
//     name:"GNRaj",
//     age:23,
//     depart:"ECE"

// }
// obj.depart="IT"
// console.log(obj);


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
// console.log(off[3].Name="haran");


// task 
 // schl obj , give 4 data , update 1st index and 2nd index

//  var schl=[
//     {
//         Name
//     }
//  ]

// const spl="java script"
// const spl2=spl.split("")
// console.log(spl2);


// const val="trendnologies"
// const newval=val.indexof ("0")
// console.log(newval);

// task

//foreach loop:

//["mobile","laptop","headphones","watch","tab"]

//index,values

// const techarr=["mobile","laptop","headphones","watch","tab"]
// techarr.forEach((val,idx)=>console.log(val,idx));


//for in:
//nested object :2 objecct :animal[animal obj],bird[bird obj],fish[fish obj]

// const obj=[
//     {
//         animal:"lion",
//         bird:"eagle",
//         fish:"tuna"
//     },
//     {
//         animal:"tiger",
//         bird:"peacock",
//         fish:"dolphin"
//     },
//     {
//         animal:"elephant",
//         bird:"parrot",
//         fish:"shark"
//     }
// ]
// for(let x in obj){
//     console.log(x+"=>"+"obj[x]");
    
// }


//for of
//"Trendnologies"


// const num=[1,2,3,4,5,6,7,8,9,10]
//  const filt=num.filter((val,idx,accarr)=>val%2==0)
//  console.log(filt);


// function task1(){
//     setInterval(() => {
//         console.log("He went to school");
        
//     }, 4000);
// }
// function task2(b){
//     setTimeout(() => {
//         console.log("He complete the Breakfast");
//         b()
//     },500);
// }
// function task3(c){
//     setTimeout(() => {
//         console.log("Gym");
//         c()
        
//     },5000 );
// }
// function task4(d){
//     setTimeout(() => {
//         console.log("Morning Wakeup 5am");
//         d()
//     }, 3000);
// }
// task4(()=>{
//     task3(()=>{
//         task2(()=>{
//             task1()
//         })
//     })
// })