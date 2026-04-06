var highTemperatures = [55, 57, 53, 47, 56, 50, 52];
var lowTemperatures = [33, 30, 29, 35, 31, 32]; 

// 1. Print the highest temperature to the console.

var highestTemp = highTemperatures[0];

for (var i = 1; i < highTemperatures.length; i++) {

    if (highTemperatures[i] > highestTemp) {
        highestTemp = highTemperatures[i];
    }
}
console.log(`Highest temperature: ${highestTemp}`);

// 2. Print the lowest temperature to the console.

var lowestTemp = lowTemperatures[0];

for (var i = 1; i < lowTemperatures.length; i++) {
    if (lowTemperatures[i] < lowestTemp) {
        lowestTemp = lowTemperatures[i];
    }
}
console.log(`Lowest temperature: ${lowestTemp}`);

// 3. The average high temperature from the data set

var sumHigh = 0;

for (var i = 0; i < highTemperatures.length; i++) {
    sumHigh += highTemperatures[i];
}

var averageHigh = sumHigh / highTemperatures.length;
console.log(`Average high temperature: ${averageHigh}`);

// 4. The average low temperature from the data set

var sumLow = 0;

for (var i = 0; i < lowTemperatures.length; i++) {
    sumLow += lowTemperatures[i];
}

var averageLow = sumLow / lowTemperatures.length;
console.log(`Average low temperature: ${averageLow}`);

// 5. The median high temperature from the data set
//// Sort Array increase
function sortArray(arr) {
    let newArr = [...arr];

    for (let i = 0; i < newArr.length - 1; i++) {
        for (let j = 0; j < newArr.length - i - 1; j++) {
            if (newArr[j] > newArr[j + 1]) {
                let temp = newArr[j];
                newArr[j] = newArr[j + 1];
                newArr[j + 1] = temp;
            }
        }
    }

    return newArr;
}

console.log(`Sorted high temperatures: ${sortArray(highTemperatures)}`);

function calculateMedian(arr) {
    let sortedArr = sortArray(arr);
    let len = sortedArr.length;
    if (len % 2 === 0) {
        return (sortedArr[len / 2 - 1] + sortedArr[len / 2]) / 2;
    } else {
        return sortedArr[Math.floor(len / 2)];
    }
}
console.log(`Median high temperature: ${calculateMedian(highTemperatures)}`);

// 6. The median low temperature from the data set
console.log(`Sorted low temperatures: ${sortArray(lowTemperatures)}`);
console.log(`Median low temperature: ${calculateMedian(lowTemperatures)}`);
