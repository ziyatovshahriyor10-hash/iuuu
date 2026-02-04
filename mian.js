

let ismlar = ["zapar", "chaqmoq", "shaha", "hakimi"];

let javob = confirm(ismlar.join(" - "));

if (javob) {
  
  let yangi = prompt("Qo‘shmoqchi bo‘lgan ma’lumotni kiriting:");
  if (yangi) {
    ismlar.push(yangi); 
  }
} else {
  
  if (Math.random() < 0.5) {
    ismlar.shift(); 
    ismlar.pop(); 
  }
}

alert("Natija: " + ismlar.join(" - "));
