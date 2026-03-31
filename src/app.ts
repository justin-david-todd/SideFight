/**
 * To Compile: 
 * ./node_modules/.bin/esbuild src/app.ts --bundle --outfile=dist/app.js --sourcemap
 * 
 * 
 * To execute js file: 
 * node dist/app.js
 */

const num: number = 1;

const testPhrase: string = "Test Successful"

console.log(num);
console.log(testPhrase);