let num = 12
let num2 = "12"
let str = "words"

// // console.log("num ",typeof(num));
// console.log("str ",typeof(str));
// // console.log("str ",typeof(Number(num2)));
// // console.log("str 2 ",typeof(Number(str)));
// // console.log("str 3 ",Number(str));
// console.log(parseInt(num2));
// console.log(num2);
// console.log(parseInt(str));


// console.log(Number(str)%1);
// console.log(num%1);
// console.log(num2%1);



exports.intcheck = (x)=>{
    let num = 12
    let str = "words"

    //  if(parseInt(x)){
    //     return result = "int"
    // }else if (!parseInt(x)){
    //     return result = "str"
    // }

    if(Number(x)%1 === 0){
        return result = "int"
    }else if (Number(x)%1 !== 0){
        return result = "str"
    }
}

exports.strcheck = (x)=>{
    if(x.length < 3){
        return result2 = 2
    }else{
        return result2 = 3
    }
}

