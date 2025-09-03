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
 * Complete the 'plusMinus' function below.
 *
 * The function accepts INTEGER_ARRAY arr as parameter.
 */

function plusMinus(arr, n) {
    var igualZero = 0;
    var maiorQueZero = 0;
    var menorQueZero = 0;
    
    for(var i = 0; i < n;i++)
    {
        if(arr[i] < 0)
        {
           menorQueZero++;
        }else if(arr[i] > 0)
        {
            maiorQueZero++;
        }else
        {
            igualZero++
        }
    }
    
     console.log(maiorQueZero/n+'\n', menorQueZero/n+'\n', igualZero/n );
    // Write your code here

}

function main() {
    const n = parseInt(readLine().trim(), 10);

    const arr = readLine().replace(/\s+$/g, '').split(' ').map(arrTemp => parseInt(arrTemp, 10));

    plusMinus(arr, n);
}