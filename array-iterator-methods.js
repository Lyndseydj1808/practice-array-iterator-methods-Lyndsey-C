//Task 1: Using forEach()
//Create an array of 5 cities
let favoriteCities = ["Destin", "Lahaina", "Key West", "Cocoa Beach", "Chicago"];

//Use forEach( ) to log each city name to the console in uppercase.
favoriteCities.forEach(favoriteCities => {
    console.log("Favorite City: ", favoriteCities.toUpperCase());
});

/*
Logs: 
Favorite City:  DESTIN
Favorite City:  LAHAINA
Favorite City:  KEY WEST
Favorite City:  COCOA BEACH
Favorite City:  CHICAGO
*/

//Task 2: Transforming with map()
//Create an array called numbers with the numbers 1-5.
let numbers = [1, 2, 3, 4, 5];

//Use map( ) to create an array where each number is squared. Call this array squares.
let squares = numbers.map(num => num * num);

//Log the new array.
console.log(squares);

// Output: [1, 4, 9, 16, 25]

//Task 3: Filtering with filter()
//Create an array called scores containing the numbers 85, 42, 90, 75, 30, and 100.
let scores = [85, 42, 90, 75, 30, 100];

//Use filter ( ) to create a new array containing only the scores greater than or equal to 80. Call this array highScores.
let highScores = scores.filter(scores => scores >= 80);

//OUtput: [85, 90, 100]

//Log the new array.
console.log(highScores);

//Task 4: Finding with find() and findIndex()
//Create an array called favoriteFood that contains a list of your favorite dishes.
let favoriteFood = ["Chicken Wings", "Tacos", "Cheesecake", "Quesadillas", "Pizza"];

//Use find() to locate the first food with more than 4 letters.
let moreThan4 = favoriteFood.find(word => word.length > 4);

console.log(moreThan4);//logs: Chicken Wings (The first food with more than 4 letters)

//Use findIndex( ) to find the index of that food.
let moreThan4Index = favoriteFood.findIndex(word => word.length > 4);

console.log(moreThan4Index);//logs: 0 (Index of the first food with more than 4 letters.)


