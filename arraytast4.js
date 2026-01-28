//Create different variables, each containing either an array or a non-array value.
let books = ["Math", "English"];
let number = 10;
let name = "Rahim";
let marks = [80, 90, 85];
//Now use isArray to check if each variable is an array.Print a message to the console indicating whether each variable is an array or not.

// Print a message to the console indicating whether each variable is an array or not.


if(Array.isArray(books)){
    console.log("it is a array name of books");
}
else{
    console.log("it is not a array name of books");
}
if(Array.isArray(number)){
    console.log("its a array");
}
else{
    console.log("its not a array");
}
if(Array.isArray(name)){
    console.log("its a array");
}
else{
    console.log("its not a array");
}
if(Array.isArray(marks)){
    console.log("its a array");
}
else{
    console.log("its not a array");
}