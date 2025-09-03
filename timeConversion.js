'use strict';

const fs = require('fs');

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
 * Complete the 'timeConversion' function below.
 *
 * The function is expected to return a STRING.
 * The function accepts STRING s as parameter.
 */

function timeConversion(s) {
    // Write your code here
     var amORpm = s.slice(-2).toUpperCase();
     
     var hora = s.trim().slice(0,8).split(':');
    
   
     if(hora[0] == "12" && amORpm == "AM")
     {
        hora[0] = "00";
        
     }else if(amORpm == "PM" && hora[0]!= "12")
     {
        hora[0] = parseInt(hora[0], 10);
        hora[0]+=12;
     }else{}
         
     
       var result = hora.join(':');
       return result;

}

function main() {
    const ws = fs.createWriteStream(process.env.OUTPUT_PATH);

    const s = readLine();

    const result = timeConversion(s);

    ws.write(result + '\n');

    ws.end();
}
