let size = "XL";

if (size === "XL") {
    console.log("price is Rs.250");
}
else if(size === "L") {
    console.log ("price is Rs.200");
}
else if (size === "M") {
    console.log("price is Rs 100");
}
else {
    console.log("price is Rs.50");
}

//Nested If Else
let marks = 45;
if (marks >=33) {
    console.log("Pass");
    if (marks >= 80) {
        console.log("Grade : O");
    }
    else  {
        console.log("Grade : A");
    }
} else {
    console.log("Better luck next time!");
}