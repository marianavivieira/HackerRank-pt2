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

function timeConversion(s) {
    let period = s.slice(-2);      
    let hour = parseInt(s.slice(0, 2));  
    let rest = s.slice(2, -2);     

    if (period === "AM") {
        if (hour === 12) {
            hour = 0;  
        }
    } else { // PM
        if (hour !== 12) {
            hour = hour + 12;  
        }
    }

    let hh = String(hour).padStart(2, "0"); 
    return hh + rest;
}

function main() {
    const ws = fs.createWriteStream(process.env.OUTPUT_PATH);

    const s = readLine();
    const result = timeConversion(s);

    ws.write(result + '\n');
    ws.end();
}
