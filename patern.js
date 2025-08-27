let input=prompt("please insert an integer number.");
let number =parseInt(input);
function printpatern(n){
    if(isNaN(n) || n<1){
        console.log("Not avalibale");
        return;
    }
    for(let i=n; i>=1; i--){
        let raw="";
        for(let j=i; j>=1; j--){
            raw +=j; 
        }
        console.log(raw);
    }
}
printpatern(number);