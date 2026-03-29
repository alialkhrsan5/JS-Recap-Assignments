function sortArray(numbers, order) {
    let sorted = [...numbers]; 
    
    if (order === "asc") {
        sorted.sort(function(a, b) {
            return a - b;
        });
    } else if (order === "desc") {
        sorted.sort(function(a, b) {
            return b - a; 
        });
    }
    
    return sorted;
}

const numbers = [5, 2, 8, 1, 9];

console.log("Nouseva (asc):", sortArray(numbers, "asc")); 
console.log("Laskeva (desc):", sortArray(numbers, "desc"));