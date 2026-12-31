export function factor(invoice:number,rate:number):number|null {
 const result=invoice*rate/100;
 return Number.isFinite(invoice)&&Number.isFinite(rate)&&invoice>0&&rate>=0&&rate<=100&&Number.isFinite(result)?result:null;
}
export function dso(receivables:number,sales:number,days:number):number|null {
 const result=receivables/sales*days;
 return [receivables,sales,days].every(Number.isFinite)&&receivables>=0&&sales>0&&Number.isInteger(days)&&days>=1&&days<=366&&Number.isFinite(result)?result:null;
}
