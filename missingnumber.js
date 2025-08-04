function missingNumber(n){
    let n = numbers.length;
    let total = (n * (n + 1)) / 2;
    let sum = 0;
    for (let i = 0; i < n; i++) {
        sum += numbers[i];
    }
    return total - sum;1    
}
console.log(missingNumber([3,0,1 ])); 