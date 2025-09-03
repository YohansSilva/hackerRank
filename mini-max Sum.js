'use strict';

process.stdin.resume();
process.stdin.setEncoding('utf-8');

let inputString = '';
let currentLine = 0;

process.stdin.on('data', function(inputStdin) {
    inputString += inputStdin;
});

process.stdin.on('end', function() {
    inputString = inputString.split('\n');

    main();
});

function readLine() {
    return inputString[currentLine++];
}

/*
 * Complete the 'miniMaxSum' function below.
 *
 * The function accepts INTEGER_ARRAY arr as parameter.
 */

function miniMaxSum(arr){
    // Write your code here
    var min = arr[0];
    var max = arr[0];
    var valorMin = 0;
    var valorMax = 0;
    var somaTotal = 0
    for(var i = 0;i< arr.length; i++)
    {
      if(arr[i] < min)
      {
        min = arr[i];
      }
      else if(arr[i] > max)
      {
        max = arr[i];
      }else{
        
      }
      somaTotal += arr[i];
    }
  
     valorMin = somaTotal - max;
     valorMax = somaTotal - min;
     console.log(valorMin, valorMax);
   
}

function main() {

    const arr = readLine().replace(/\s+$/g, '').split(' ').map(arrTemp => parseInt(arrTemp, 10));

    miniMaxSum(arr);
}
