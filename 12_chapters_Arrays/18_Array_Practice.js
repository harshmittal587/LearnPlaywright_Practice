// Find the Maximum in the array

let arr = [5,3,7,2,9,1];

arr.sort();
let length = arr.length;
// console.log(arr[length-1]);

//This will sort if we have the numbers only in single digit. if we have multiple digit number then we need to use the arrow function.

let double_digit = [10,9,22,66,2,0,87,98];

double_digit.sort((a,b) => a-b);

// console.log(double_digit.reverse());

// Reverse Array Elements

let array = [1,2,3,4,5];

// array.sort();
let reverse = array.reverse();

let output = "";
for(let i =0; i<reverse.length; i++){
output += reverse[i] + " ";
}

// console.log(output.trim());


// Find Smallest Element in Array

let small = [12,34,10,1];

small.sort((a,b) => a-b);
// console.log(small[0]);

// Find Frequency of Array Elements

let fre = [1,2,1,3,2];
let freq = {};

for (let i =0; i<fre.length; i++){
    if (freq[fre[i]]){
        freq[fre[i]]++;
    }
    else{
        freq[fre[i]] = 1;
    }
}
let output_string = "";

for (let key in freq) {
  output_string += key + " appears " + freq[key] + " times ";
}
console.log(output_string.trim());


//Find Duplicate Elements

let dup_arr = [1,2,3,2,4,1];

let seen = new Set();
let duplicates = new Set();

for (let i = 0; i < dup_arr.length; i++) {
  if (seen.has(dup_arr[i])) {
    duplicates.add(dup_arr[i]);   
  } else {
    seen.add(dup_arr[i]);
  }
}
if (duplicates.size === 0){
    console.log("No duplicates found");
}
else {
console.log([...duplicates].join(" ")); 
}
