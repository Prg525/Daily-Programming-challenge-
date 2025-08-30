// Function to calculate GCD using Euclidean algorithm
function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

// Function to calculate LCM
function lcm(a, b) {
    return (a * b) / gcd(a, b);
}

// Test Cases
console.log("LCM of 4 and 6:", lcm(4, 6));          
console.log("LCM of 5 and 10:", lcm(5, 10));        
console.log("LCM of 7 and 3:", lcm(7, 3));           
console.log("LCM of 1 and 987654321:", lcm(1, 987654321)); 
console.log("LCM of 123456 and 789012:", lcm(123456, 789012));
