import {formatMoney} from '../scripts/utils/currency.js';

console.log('Tests suite : FormatCurrency');

function convertsToDollars () {
    if(formatMoney(2095) === '20.95'){
        return  'Passed'
    } else {
        return 'Failed';
    }
}

console.log(`Converts cents to dollars : ${convertsToDollars()}`);


function WorksWithZero () {
    if(formatMoney(0) === '0.00'){
        return  'Passed'
    } else{
        return 'Failed';
    }
   
}

console.log(`Works with '0' : ${WorksWithZero()}`);


function RoundsUp(){
    if(formatMoney(2000.5) === '20.01'){
         return  'Passed'
    } else {
          return 'Failed';
    } 
  
}

console.log(`Rounds the nearest cents in number : ${RoundsUp()}`);


/* if(formatMoney(2000.4) === '20.00'){
    console.log('Passed');
} else { 
    console.log('Failed');
} */