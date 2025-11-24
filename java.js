function Number(){
let number=document.getElementById("number").value;
if(number %2){
    document.getElementById("type").innerText ="Number is Odd.";

}
else{
    document.getElementById("type").innerText ="Number is Even.";
}
}
function score(){
    let score=document.getElementById("score").value;

if(score >= 90 && score <= 100){
    document.getElementById("Grade").innerText ="Grada is A";

}
else if(score >= 80 && score <= 90){
    document.getElementById("Grade").innerText ="Grada is B";
}
else if(score >= 70 && score <= 80){
    document.getElementById("Grade").innerText ="Grada is C";
}
else if(score >= 60 && score <= 70){
    document.getElementById("Grade").innerText ="Grada is D";
}

else{
    document.getElementById("Grade").innerText ="Grada is F";
}
}
function Week(){
    let day=document.getElementById("day").value ;
    switch (day) {
            case "1":
            document.getElementById("nday").innerText ="sunday";
            break;
            case "2":
            document.getElementById("nday").innerText ="monday";
            break;
    
            case "3":
            document.getElementById("nday").innerText ="tuesday";
            break;
    
            case "4":
            document.getElementById("nday").innerText ="wednesday";
            break;
    
            case "5":
            document.getElementById("nday").innerText ="thursday";
            break;
    
            case" 6":
            document.getElementById("nday").innerText ="friday";
            break;
    
            case "7":
            document.getElementById("nday").innerText ="saturday";
            break;
    
    
            default:
            document.getElementById("nday").innerText = "Invalid day!";
            break;
}
}
function color2(){
    let color=document.getElementById("color").value ;
switch(color){
    case "red":
    document.getElementById("result").innerText ="Stop";
    break;

    case "Yellow":
    document.getElementById("result").innerText ="Get Ready";
    break;

    case "green":
    document.getElementById("result").innerText ="Go";
    break;
    default:
            document.getElementById("result").innerText = "Invalid color!";
            break;

}
}

function print() { 
    let numbers = ''; 
    for (let i = 1; i <= 100; i++) {
        numbers += i + ' ';
    }
    document.getElementById("numberList").innerHTML = numbers;
}



function sum() {
    let N = document.getElementById("sum").value;
    let sum = 0;
    for (let i = 1; i <= N; i++) {
        sum += i;
    }
    document.getElementById("sumResult").innerText = "Sum of first " + N + " numbers is: " + sum;
}



   