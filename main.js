
const reader = new java.io.BufferedReader(new java.io.InputStreamReader(java.lang.System['in']));

java.lang.System.out.print('How many numbers do you want in the array? ');
let arrayLength = Number(reader.readLine());
const integers = new Array(arrayLength);
let sum=0;
let min = Infinity;
let max = 0;

for (let i = 0; i < arrayLength; i++) {
    integers[i] = Math.floor(Math.random() * 95) + 1;
    sum += integers[i];
    
    if (integers[i] > max)
        max = integers[i];
        
    if (integers[i] < min)
        min = integers[i];
}

java.lang.System.out.println('');
integers.sort();

for (let i = 0; i <arrayLength; i++)
    java.lang.System.out.print(integers[i] + ' ');

let average = sum/arrayLength;

java.lang.System.out.println('');
java.lang.System.out.println('Sum: ' + sum);
java.lang.System.out.println('Average: ' + average);
java.lang.System.out.println('Minimum: ' + min);
java.lang.System.out.println('Maximum: ' + max);
java.lang.System.out.println('Hello World');

const integerSet = new java.util.HashSet();

for (let i = 0; i < arrayLength; i++)
    integerSet.add(integers[i]);

let setArray = Array.from(integerSet);
java.lang.System.out.print('Unique values: ');

setArray.sort(function (a, b) { return a - b; });

for (let i = 0; i < setArray.length; i++)
    java.lang.System.out.print(setArray[i] + ' ');

java.lang.System.out.println('');
