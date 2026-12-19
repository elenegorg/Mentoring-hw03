// 10 % 4 გამოიტანს 2;
// 3 + 4 * 2 გამოიტსანს 11;
// (3 + 4) * 2 გამოიტანს 14;
// "7" + 2 გამოიტანს "72";
// "7" - 2 გამოიტანს 5;
// "10" / "2" გამოიტანს 5;
// 2 + 2 + "2" გამოიტანს "42";
// "2" + 2 + 2 გამოიტანს "222";
// "3" == 3 გამოიტანს true;
// "3" === 3 გამოიტანს false;
// false == 0 გამოიტანს true;
// Number("") გამოიტანს 0;
// Number ("7px") გამოიტანს NaN;
// parseInt("7px") გამოიტანს 7;
// parseFloat("3.5kg") + 1 გამოიტანს 4.5;
// "4" * "5" - 1 გამოიტანს 19;
console.log(10 % 4);
console.log(3 + 4 * 2);
console.log((3 + 4) * 2);
console.log("7" + 2);
console.log("7" - 2);
console.log("10" / "2");
console.log(2 + 2 + "2"); //რადგან თავიდან შეკრებას შეასრულებს და შემდეგ სტრინგს უბრალოდ გვერდით მიუწერს.
console.log("2" + 2 +2); //რადგან თავიდან სტრინგით იწყება, ხდება კონკატინაცია და დანარჩენი რიცვებიც სტრინგად იქცევა.
console.log("3" == 3);
console.log("3" === 3); //რადგან სამი ტოლლობის ნიშანი არა მხოლოდ რიცხვებს, ასევე ტიპებსაც ადარებს ერთმანეთს.
console.log(false == 0);
console.log(Number(""));
console.log(Number("7px")); 
console.log(parseInt("7px")); 
console.log(parseFloat("3.5kg") + 1);
console.log("4" * "5" - 1);
//ვარაუდი: "string" "number" "boolean" "number" "string" "number";
console.log(typeof ("5" + 3)); //"53"
console.log(typeof ("5" - 3)); //2
console.log(typeof (5 > 3)); //true
console.log(typeof Number("abc")); //NaN, რადგან NaN არის Number ტიპის;
console.log(typeof "false"); //string
console.log(typeof (10 % 3)); //1
//ვარაუდი: პირველი ხაზი დაბეჭდავს "2015", ხოლო მეორე ხაზი დაბეჭდავს 1007.5;
const price1 = "20";
const price2 = "15";
console.log(price1 + price2); //2015
console.log((price1 + price2) / 2); //1007.5
const sum = Number(price1) + Number(price2);
console.log(sum); //35
console.log(sum / 2); //17.5
// ვარაუდი: leftover = 5, fullRooms = 7
const students = 47;
const roomSize = 6;
const leftover = students % roomSize;
const fullRooms = (students - leftover) / roomSize;
console.log("დარჩენილი სტუდენტები: " + leftover); // 5
console.log("სრული ოთახები: " + fullRooms); // 7
// ვარაუდი: (2 + 25) % 7 = 6 (კვირა), (0 + 100) % 7 = 2 (ოთხშაბათი)
const daysOfWeek = ["ორშაბათი", "სამშაბათი", "ოთხშაბათი", "ხუთშაბათი", "პარასკევი", "შაბათი", "კვირა"];
const day1 = (2 + 25) % 7;  // 6
const day2 = (0 + 100) % 7; // 2
console.log(day1, daysOfWeek[day1]); // 6 "კვირა"
console.log(day2, daysOfWeek[day2]); // 2 "ოთხშაბათი"
// ვარაუდი (n = 84): true, false, true, false, false, 4
//const n = 84;
//const isEven = n % 2 === 0;
//const isOdd = n % 2 !== 0;
//const divBy3 = n % 3 === 0;
//const divBy5 = n % 5 === 0;
//const divBy3and5 = (n % 3 === 0) && (n % 5 === 0);
//const lastDigit = n % 10;
//console.log({ isEven, isOdd, divBy3, divBy5, divBy3and5, lastDigit });
const n = 45;
const isEven = n % 2 === 0;
const isOdd = n % 2 !== 0;
const divBy3 = n % 3 === 0;
const divBy5 = n % 5 === 0;
const divBy3and5 = (n % 3 === 0) && (n % 5 === 0);
const lastDigit = n % 10;
console.log({ isEven, isOdd, divBy3, divBy5, divBy3and5, lastDigit });
//როცა 84-ის ნაცვლად 45 ჩავსვამთ, მაშინ შედეგები იქნება: isEven = false, isOdd = true, divBy3 = true, divBy5 = true, divBy3and5 = true, lastDigit = 5, უცვლელი დარჩება.
// ვარაუდი: 2 სთ 15 წთ და 1 სთ 2 წთ 5 წმ
const totalMinutes = 135;
const minutesLeft = totalMinutes % 60;
const hours = (totalMinutes - minutesLeft) / 60;
console.log(hours + " სთ " + minutesLeft + " წთ");
const totalSeconds = 3725;
const s = totalSeconds % 60;
const totalMins = (totalSeconds - s) / 60;
const m = totalMins % 60;
const h = (totalMins - m) / 60;
console.log(h + " სთ " + m + " წთ " + s + " წმ");
//1. canBorrow: hasCard && !hasDebt
//ვარაუდები: true, false, false, false
console.log(true && !false);  // true
console.log(true && !true);   // false
console.log(false && !false); // false
console.log(false && !true);  // false

//2. canEnter: hasTicket || isVIP
//ვარაუდები: true, true, true, false
console.log(true || true);    // true
console.log(true || false);   // true
console.log(false || true);   // true
console.log(false || false);  // false
//9. ა) canWatch
//ვარაუდები: true, false, true, false
const checkWatch = (age, hasParent, isBlocked) => (age >= 18 || hasParent) && !isBlocked;
console.log(checkWatch(16, true, false));  // true
console.log(checkWatch(16, true, true));   // false
console.log(checkWatch(20, false, false)); // true
console.log(checkWatch(15, false, false)); // false
//9. ბ) პრიორიტეტი
// ვარაუდები: true, false, true, false
console.log(true || false && false); // true
console.log((true || false) && false); // false
console.log(!true || true); // true
console.log(!(true || true)); // false