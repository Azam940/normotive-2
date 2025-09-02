let a = "";

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    a += i + " ";
  }
}
console.log(a.trim()); 


let n = 10;
let summa = 0;

for (let j = 1; j <= n; j++) {
  summa += j;
}

console.log("1 dan " + n + " gacha yig‘indi = " + summa);


let nums = [7, -8, 2, 6, 9, -4, 12, 3, -11, 18];
let yigindi = 0;

for (let k = 0; k < nums.length; k++) {
  if (nums[k] > 0 && nums[k] % 2 === 0) {
    yigindi += nums[k];
  }
}

console.log("Yig‘indi = " + yigindi); 


let natija = "";

for (let m = 1; m <= 100; m++) {
  if (m % 3 === 0 && m % 5 === 0) {
    natija += m + " ";
  }
}

console.log(natija.trim()); 


let arr = [2, -8, 2, 1, 5, 4, -15, 9, 13];

let engKatta = Math.max(...arr);
let engKichik = Math.min(...arr);

console.log("Kattasi " + engKatta + ". Kichigi " + engKichik);