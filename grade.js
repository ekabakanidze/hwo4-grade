//grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 100){
    grade = "A";
} else if ( score >= 91) {
    grade = "B";
} else if (score <= 51) {
    grade = "C"
} else if(score >= 50) {
    grade = "D";
} else {
    grade = "G";
}

console.log(grade);

const hasPassed = score >= 50? "ჩააბარეთ" : "ვერ ჩააბარეთ";


switch (grade) {
   case "A":
console.log(`გილოცავთ! თქვენ მიიღეთ ${grade} და ${hasPassed}`);
break;
    case "B":
    console.log(`ყოჩაღ! თქვენ მიიღეთ ${grade} და ${hasPassed}`);
 break;
    case "C":
    console.log(`ყოჩაღ! თქვენ მიიღეთ ${grade} და ${hasPassed}`);
break;
    case "D":
        console.log(`ყოჩაღ! თქვენ მიიღეთ ${grade} და ${hasPassed}`);
break;
    case "G":
        console.log(`სამწუხაროდ, გაცნობებთ, რომ თქვენ მიირეთ ${grade} და ${hasPassed}`);
break;
    default:
        console.log(`სამწუხაროდ, თქვენ ქულა არ მიგიღიათ`)

}