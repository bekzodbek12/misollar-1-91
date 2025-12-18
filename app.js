// // // 1. Sonning musbat yoki manfiyligini aniqlash
// // let son = parseFloat(prompt("Sonni kiriting:"));
// // if (son > 0) {
// //     alert("Musbat son");
// // } else if (son < 0) {
// //     alert("Manfiy son");
// // } else {
// //     alert("Son nolga teng");
// // }

// // // 2. Juft yoki toq sonni aniqlash
// // let son2 = parseInt(prompt("Sonni kiriting:"));
// // if (son2 % 2 === 0) {
// //     alert("Juft son");
// // } else {
// //     alert("Toq son");
// // }

// // // 3. Uchta sondan kattasini topish
// // let a = parseFloat(prompt("Birinchi son:"));
// // let b = parseFloat(prompt("Ikkinchi son:"));
// // let c = parseFloat(prompt("Uchinchi son:"));
// // let katta = a;
// // if (b > katta) katta = b;
// // if (c > katta) katta = c;
// // alert("Kattasi: " + katta);

// // // 4. Baholash tizimi
// // let ball = parseFloat(prompt("Ballni kiriting:"));
// // if (ball >= 90) {
// //     alert("A'lo");
// // } else if (ball >= 80) {
// //     alert("Yaxshi");
// // } else if (ball >= 70) {
// //     alert("Qoniqarli");
// // } else {
// //     alert("Qoniqarsiz");
// // }

// 5. Chegirma hisoblash
let summa = parseFloat(prompt("Mahsulotlar summasi:"));
let chegirma = 0;
if (summa > 100000) {
    chegirma = summa * 0.10;
} else if (summa >= 50000) {
    chegirma = summa * 0.05;
}
alert("Chegirma: " + chegirma + " so'm");

// // // 6. Tug'ilgan yildan yoshni aniqlash
// // let yil = parseInt(prompt("Tug'ilgan yilingiz:"));
// // let hozirgiYil = new Date().getFullYear();
// // let yosh = hozirgiYil - yil;
// // if (yosh < 18) {
// //     alert("Voyaga yetmagan");
// // } else {
// //     alert("Yoshingiz: " + yosh);
// // }

// // // 7. Foydalanuvchini kirish qilish
// // let login = prompt("Login:");
// // let parol = prompt("Parol:");
// // if (login === "admin" && parol === "1234") {
// //     alert("Hush kelibsiz!");
// // } else {
// //     alert("Login yoki parol noto‘g‘ri");
// // }

// // // 8. Tepalik yoki pastlikni aniqlash (harorat)
// // let harorat = parseFloat(prompt("Haroratni kiriting:"));
// // if (harorat < 0) {
// //     alert("Muzlik");
// // } else if (harorat < 30) {
// //     alert("Yoqimli harorat");
// // } else {
// //     alert("Juda issiq");
// // }

// // // 9. Havola qabul qilish (soatga qarab)
// // let soat = parseInt(prompt("Soatni kiriting (0-23):"));
// // if (soat >= 6 && soat < 12) {
// //     alert("Ertalab");
// // } else if (soat >= 12 && soat < 18) {
// //     alert("Kunduzi");
// // } else {
// //     alert("Kechasi");
// // }

// // // 10. Oy mavsumi aniqlash
// // let oy = parseInt(prompt("Oy raqamini kiriting (1-12):"));
// // if ([12,1,2].includes(oy)) {
// //     alert("Qish");
// // } else if ([3,4,5].includes(oy)) {
// //     alert("Bahor");
// // } else if ([6,7,8].includes(oy)) {
// //     alert("Yoz");
// // } else if ([9,10,11].includes(oy)) {
// //     alert("Kuz");
// // } else {
// //     alert("Noto‘g‘ri oy raqami");
// // }

// // // 11. Hafta kuni aniqlash
// // let kun = parseInt(prompt("Haftaning kun raqamini kiriting (1-7):"));
// // let hafta = {
// //     1: "Dushanba",
// //     2: "Seshanba",
// //     3: "Chorshanba",
// //     4: "Payshanba",
// //     5: "Juma",
// //     6: "Shanba",
// //     7: "Yakshanba"
// // };
// // alert(hafta[kun] || "Noto‘g‘ri kun raqami");

// // // 12. Mahsulot narxini aniqlash
// // let soni = parseInt(prompt("Mahsulot sonini kiriting:"));
// // let narx = soni < 10 ? 500 : 450;
// // alert("Mahsulot narxi: " + narx + " so'm");

// // // 13. Yil fasli bo‘yicha harorat tavsiyasi
// // let fasl = prompt("Faslni kiriting (qish, bahor, yoz, kuz):").toLowerCase();
// // if (fasl === "qish") {
// //     alert("Sovuq, issiq kiyining.");
// // } else if (fasl === "bahor") {
// //     alert("Ob-havo o‘zgaruvchan, ehtiyot bo‘ling.");
// // } else if (fasl === "yoz") {
// //     alert("Issiq, suyuqlik ko‘proq iching.");
// // } else if (fasl === "kuz") {
// //     alert("Sovuq kunlarga tayyor turing.");
// // } else {
// //     alert("Noto‘g‘ri fasl nomi");
// // }

// // // 14. O‘yin ballariga qarab bonus hisoblash
// // let ballOyin = parseInt(prompt("O'yin ballarini kiriting:"));
// // let bonus = 0;
// // if (ballOyin < 50) {
// //     bonus = 0;
// // } else if (ballOyin <= 100) {
// //     bonus = 10;
// // } else {
// //     bonus = 20;
// // }
// // alert("Bonus ball: " + bonus);

// // // 15. Son 5 ga va 3 ga bo‘linishini tekshirish
// // let son3 = parseInt(prompt("Son kiriting:"));
// // if (son3 % 3 === 0 && son3 % 5 === 0) {
// //     alert("5 va 3 ga bo‘linadi");
// // } else {
// //     alert("Bo‘linmaydi");
// // }

// // // 16. Avtomobil jarimasi
// // let tezlik = parseFloat(prompt("Avtomobil tezligini kiriting (km/soat):"));
// // if (tezlik < 60) {
// //     alert("Tezlik me’yorida");
// // } else if (tezlik <= 80) {
// //     alert("Ogohlantirish");
// // } else {
// //     alert("Jarima");
// // } 

// // math misollari
// // 41
// // function tasodifiySon() {
// //     let son = Math.floor(Math.random() * 51);
// //     return son;
// // }
// // console.log(tasodifiySon());

// // // 42
// // function engKattaSon(a, b, c) {
// //     return Math.max(a, b, c);
// // }

// // console.log(engKattaSon(12, 45, 33));

// // // 43
// // function engKichikSon(a, b, c, d, e) {
// //     return Math.min(a, b, c, d, e);
// // }

// // console.log(engKichikSon(18, 3, 25, 7, 10));

// // 44
// // function kvadratIldiz(son) {
// //     return Math.sqrt(son);
// // }

// // console.log(kvadratIldiz(81));

// // 45
// // let son = 7.8;
// // let pastgaYaxlitlangan = Math.floor(son);

// // console.log(pastgaYaxlitlangan); 

// // 46
// // let son = 9.4;
// // let yaxlitlangan = Math.round(son);

// // console.log(yaxlitlangan); 

// // 47
// // let manfiySon = -10;
// // let musbatSon = Math.abs(manfiySon);

// // console.log(musbatSon);

// Bekzodbek, [6/2/2025 1:53 PM]
// Bekzodbek, [5/30/2025 11:12 AM]
// // 1. Sonning musbat yoki manfiyligini aniqlash
// let son = parseFloat(prompt("Sonni kiriting:"));
// if (son > 0) {
//     alert("Musbat son");
// } else if (son < 0) {
//     alert("Manfiy son");
// } else {
//     alert("Son nolga teng");
// }

// // 2. Juft yoki toq sonni aniqlash
// let son2 = parseInt(prompt("Sonni kiriting:"));
// if (son2 % 2 === 0) {
//     alert("Juft son");
// } else {
//     alert("Toq son");
// }

// // 3. Uchta sondan kattasini topish
// let a = parseFloat(prompt("Birinchi son:"));
// let b = parseFloat(prompt("Ikkinchi son:"));
// let c = parseFloat(prompt("Uchinchi son:"));
// let katta = a;
// if (b > katta) katta = b;
// if (c > katta) katta = c;
// alert("Kattasi: " + katta);

// // 4. Baholash tizimi
// let ball = parseFloat(prompt("Ballni kiriting:"));
// if (ball >= 90) {
//     alert("A'lo");
// } else if (ball >= 80) {
//     alert("Yaxshi");
// } else if (ball >= 70) {
//     alert("Qoniqarli");
// } else {
//     alert("Qoniqarsiz");
// }

// // 5. Chegirma hisoblash
// let summa = parseFloat(prompt("Mahsulotlar summasi:"));
// let chegirma = 0;
// if (summa > 100000) {
//     chegirma = summa * 0.10;
// } else if (summa >= 50000) {
//     chegirma = summa * 0.05;
// }
// alert("Chegirma: " + chegirma + " so'm");

// // 6. Tug'ilgan yildan yoshni aniqlash
// let yil = parseInt(prompt("Tug'ilgan yilingiz:"));
// let hozirgiYil = new Date().getFullYear();
// let yosh = hozirgiYil - yil;
// if (yosh < 18) {
//     alert("Voyaga yetmagan");
// } else {
//     alert("Yoshingiz: " + yosh);
// }

// // 7. Foydalanuvchini kirish qilish
// let login = prompt("Login:");
// let parol = prompt("Parol:");
// if (login === "admin" && parol === "1234") {
//     alert("Hush kelibsiz!");
// } else {
//     alert("Login yoki parol noto‘g‘ri");
// }

// // 8. Tepalik yoki pastlikni aniqlash (harorat)
// let harorat = parseFloat(prompt("Haroratni kiriting:"));
// if (harorat < 0) {
//     alert("Muzlik");
// } else if (harorat < 30) {
//     alert("Yoqimli harorat");
// } else {
//     alert("Juda issiq");
// }

// // 9. Havola qabul qilish (soatga qarab)
// let soat = parseInt(prompt("Soatni kiriting (0-23):"));
// if (soat >= 6 && soat < 12) {
//     alert("Ertalab");
// } else if (soat >= 12 && soat < 18) {
//     alert("Kunduzi");
// } else {
//     alert("Kechasi");
// }

// // 10. Oy mavsumi aniqlash
// let oy = parseInt(prompt("Oy raqamini kiriting (1-12):"));
// if ([12,1,2].includes(oy)) {
//     alert("Qish");
// } else if ([3,4,5].includes(oy)) {
//     alert("Bahor");
// } else if ([6,7,8].includes(oy)) {
//     alert("Yoz");
// } else if ([9,10,11].includes(oy)) {
//     alert("Kuz");
// } else {
//     alert("Noto‘g‘ri oy raqami");
// }

// // 11. Hafta kuni aniqlash
// let kun = parseInt(prompt("Haftaning kun raqamini kiriting (1-7):"));
// let hafta = {
//     1: "Dushanba",
//     2: "Seshanba",
//     3: "Chorshanba",
//     4: "Payshanba",
//     5: "Juma",
//     6: "Shanba",
//     7: "Yakshanba"
// };
// alert(hafta[kun] || "Noto‘g‘ri kun raqami");

// // 12. Mahsulot narxini aniqlash
// let soni = parseInt(prompt("Mahsulot sonini kiriting:"));
// let narx = soni < 10 ? 500 : 450;
// alert("Mahsulot narxi: " + narx + " so'm");

// // 13. Yil fasli bo‘yicha harorat tavsiyasi
// let fasl = prompt("Faslni kiriting (qish, bahor, yoz, kuz):").toLowerCase();
// if (fasl === "qish") {
//     alert("Sovuq, issiq kiyining.");
// } else if (fasl === "bahor") {
//     alert("Ob-havo o‘zgaruvchan, ehtiyot bo‘ling.");
// } else if (fasl === "yoz") {
//     alert("Issiq, suyuqlik ko‘proq iching.");
// } else if (fasl === "kuz") {
//     alert("Sovuq kunlarga tayyor turing.");
// } else {
//     alert("Noto‘g‘ri fasl nomi");
// }

// // 14. O‘yin ballariga qarab bonus hisoblash
// let ballOyin = parseInt(prompt("O'yin ballarini kiriting:"));
// let bonus = 0;
// if (ballOyin < 50) {
//     bonus = 0;
// } else if (ballOyin <= 100) {
//     bonus = 10;
// } else {
//     bonus = 20;
// }
// alert("Bonus ball: " + bonus);

// // 15. Son 5 ga va 3 ga bo‘linishini tekshirish
// let son3 = parseInt(prompt("Son kiriting:"));
// if (son3 % 3 === 0 && son3 % 5 === 0) {
//     alert("5 va 3 ga bo‘linadi");
// } else {
//     alert("Bo‘linmaydi");
// }

// Bekzodbek, [6/2/2025 1:53 PM]
// // 16. Avtomobil jarimasi
// let tezlik = parseFloat(prompt("Avtomobil tezligini kiriting (km/soat):"));
// if (tezlik < 60) {
//     alert("Tezlik me’yorida");
// } else if (tezlik <= 80) {
//     alert("Ogohlantirish");
// } else {
//     alert("Jarima");
// }

// Bekzodbek, [5/30/2025 11:12 AM]
// // 17. Chiqimlarni hisoblash
// let daromad = parseFloat(prompt("Oylik daromad:"));
// let xarajat = parseFloat(prompt("Xarajatlar:"));
// if (xarajat < daromad) {
//     alert("Tejamkorlik");
// } else if (xarajat === daromad) {
//     alert("Barqaror");
// } else {
//     alert("Ortiqcha sarf-xarajat");
// }

// // 18. Narx cheklovi
// let narxMahsulot = parseFloat(prompt("Mahsulot narxi:"));
// if (narxMahsulot > 100000) {
//     alert("Qimmat");
// } else if (narxMahsulot >= 50000) {
//     alert("O‘rtacha");
// } else {
//     alert("Arzon");
// }

// // 19. Musbat bo‘lsa 1 ga oshirish, aks holda o‘zgartirmaslik
// let son4 = parseInt(prompt("Sonni kiriting:"));
// if (son4 > 0) son4 += 1;
// alert("Natija: " + son4);

// // 20. Musbat bo‘lsa 1 ga oshirish, aks holda 2 ga kamaytirish
// let son5 = parseInt(prompt("Sonni kiriting:"));
// if (son5 > 0) {
//     son5 += 1;
// } else {
//     son5 -= 2;
// }
// alert("Natija: " + son5);

// // 21. Musbat bo‘lsa 1 ga oshirish, manfiy bo‘lsa 2 ga kamaytirish, 0 bo‘lsa 10 ni o‘zlashtirish
// let son6 = parseInt(prompt("Sonni kiriting:"));
// if (son6 > 0) {
//     son6 += 1;
// } else if (son6 < 0) {
//     son6 -= 2;
// } else {
//     son6 = 10;
// }
// alert("Natija: " + son6);

// // 22. Uchta son orasidan nechta musbat son borligini aniqlash
// let sonA = parseInt(prompt("1-son:"));
// let sonB = parseInt(prompt("2-son:"));
// let sonC = parseInt(prompt("3-son:"));
// let musbatSoni = 0;
// [sonA, sonB, sonC].forEach(num => {
//     if (num > 0) musbatSoni++;
// });
// alert("Musbat sonlar soni: " + musbatSoni);

// // 23. Uchta son orasidan nechta musbat va manfiy borligini aniqlash
// let sonX = parseInt(prompt("1-son:"));
// let sonY = parseInt(prompt("2-son:"));
// let sonZ = parseInt(prompt("3-son:"));
// let musbatSon = 0, manfiySon = 0;
// [sonX, sonY, sonZ].forEach(num => {
//     if (num > 0) musbatSon++;
//     else if (num < 0) manfiySon++;
// });
// alert("Musbatlar: " + musbatSon + ", Manfiylar: " + manfiySon);

// // 24. Ikkita son berilgan. Kattasini aniqlash
// let son1 = parseInt(prompt("1-son:"));
// let son2_ = parseInt(prompt("2-son:"));
// if (son1 > son2_) {
//     alert("Kattasi: " + son1);
// } else if (son2_ > son1) {
//     alert("Kattasi: " + son2_);
// } else {
//     alert("Sonlar teng");
// }

// Bekzodbek, [5/30/2025 11:14 AM]
// // 25. Ikkita butun son berilgan. Kichigining tartib raqamini aniqlash (1 yoki 2)
// let y1 = parseInt(prompt("25 - 1-sonni kiriting:"));
// let y2 = parseInt(prompt("25 - 2-sonni kiriting:"));
// if (y1 < y2) alert("Kichigi 1-son");
// else if (y2 < y1) alert("Kichigi 2-son");
// else alert("Sonlar teng");

// // 26. Ikkita butun son berilgan. Avval kattasini, keyin kichigini chiqarish
// let z1 = parseInt(prompt("26 - 1-sonni kiriting:"));
// let z2 = parseInt(prompt("26 - 2-sonni kiriting:"));
// if (z1 >= z2) alert("Kattasi: " + z1 + ", Kichigi: " + z2);
// else alert("Kattasi: " + z2 + ", Kichigi: " + z1);

// // 27. A va B haqiqiy sonlari berilgan. A kichik, B katta bo‘lsin (agar kerak bo‘lsa almashtirish)
// let A = parseFloat(prompt("27 - A ni kiriting:"));
// let B = parseFloat(prompt("27 - B ni kiriting:"));
// if (A > B) {
//   let temp = A;
//   A = B;
//   B = temp;
// }
// alert(A: ${A}, B: ${B});

// // 28. A va B butun sonlari berilgan. Agar teng bo‘lmasa, A va B yig‘indisini o‘zlashtiradi, aks holda 0
// let A28 = parseInt(prompt("28 - A ni kiriting:"));
// let B28 = parseInt(prompt("28 - B ni kiriting:"));
// if (A28 !== B28) {
//   let sum = A28 + B28;
//   A28 = sum;
//   B28 = sum;
// } else {
//   A28 = 0;
//   B28 = 0;
// }
// alert(A: ${A28}, B: ${B28});

// // 29. A va B butun sonlari berilgan. Agar teng bo‘lmasa, A va B kattasini o‘zlashtiradi, aks holda 0
// let A29 = parseInt(prompt("29 - A ni kiriting:"));
// let B29 = parseInt(prompt("29 - B ni kiriting:"));
// if (A29 !== B29) {
//   let katta = A29 > B29 ? A29 : B29;
//   A29 = katta;
//   B29 = katta;
// } else {
//   A29 = 0;
//   B29 = 0;
// }
// alert(A: ${A29}, B: ${B29});

// Bekzodbek, [6/2/2025 1:53 PM]
// // 30. Uchta son berilgan. Kichigini aniqlash
// let u1 = parseFloat(prompt("30 - 1-son:"));
// let u2 = parseFloat(prompt("30 - 2-son:"));
// let u3 = parseFloat(prompt("30 - 3-son:"));
// let kichik = u1;
// if (u2 < kichik) kichik = u2;
// if (u3 < kichik) kichik = u3;
// alert("Kichigi: " + kichik);

// // 31. Uchta son berilgan. O‘rtachasi (katta va kichik orasidagi) ni aniqlash
// let v1 = parseFloat(prompt("31 - 1-son:"));
// let v2 = parseFloat(prompt("31 - 2-son:"));
// let v3 = parseFloat(prompt("31 - 3-son:"));
// let arr = [v1, v2, v3];
// arr.sort((a,b) => a - b);
// alert("O'rtacha son: " + arr[1]);


// // 32. Toq sonlar yig‘indisi 1 dan 100 gacha
// let yigindi = 0;
// for (let i = 1; i <= 100; i += 2) {
//   yigindi += i;
// }
// console.log("32 - Toq sonlar yig'indisi:", yigindi);

// // 33. Teskari so‘zni chiqarish
// let soz = prompt("33 - So'z kiriting:");
// let teskari = "";
// for (let i = soz.length - 1; i >= 0; i--) {
//   teskari += soz[i];
// }
// console.log("Teskari so'z:", teskari);

// // 34. 1 dan 50 gacha bo‘lgan 5 ga bo‘linadigan sonlarni chiqarish
// for (let i = 1; i <= 50; i++) {
//   if (i % 5 === 0) console.log("34 - 5 ga bo‘linadi:", i);
// }

// // 35. 10 marta "Salom, dunyo!"
// for (let i = 0; i < 10; i++) {
//   console.log("35 - Salom, dunyo!");
// }

// // 36. 1 dan 10 gacha bo‘lgan sonlarning yig‘indisi
// let sum36 = 0;
// for (let i = 1; i <= 10; i++) {
//   sum36 += i;
// }
// console.log("36 - 1 dan 10 gacha sonlar yig'indisi:", sum36);

// // 37. Palindromni tekshirish
// let matn = prompt("37 - Matn yoki son kiriting:");
// let palin = true;
// for (let i = 0; i < matn.length / 2; i++) {
//   if (matn[i] !== matn[matn.length - 1 - i]) {
//     palin = false;
//     break;
//   }
// }
// console.log(palin ? "Palindrom" : "Palindrom emas");

// // 38. Tub sonlarni hisoblash va yig‘indisi oraliqda A dan B gacha
// let A38 = parseInt(prompt("38 - Oraliq boshlanishi A:"));
// let B38 = parseInt(prompt("38 - Oraliq tugashi B:"));
// if (A38 > B38) [A38, B38] = [B38, A38]; // almash

// function tubSonmi(n) {
//   if (n < 2) return false;
//   for (let i = 2; i <= Math.sqrt(n); i++) {
//     if (n % i === 0) return false;
//   }
//   return true;
// }

// let tubSonlarSoni = 0;
// let tubSonlarYigindi = 0;
// for (let i = A38; i <= B38; i++) {
//   if (tubSonmi(i)) {
//     tubSonlarSoni++;
//     tubSonlarYigindi += i;
//   }
// }
// console.log(38 - Tub sonlar soni: ${tubSonlarSoni}, Yig'indisi: ${tubSonlarYigindi});

// // 39. 1 dan 10 gacha bo‘lgan sonlar orasidan faqat 5 ga bo‘linadiganlar
// for (let i = 1; i <= 10; i++) {
//   if (i % 5 === 0) console.log("39 - 5 ga bo‘linadi:", i);
// }

// Bekzodbek, [5/30/2025 11:14 AM]
// // 40. 1 dan 5 gacha sonlarning kvadratlari
// for (let i = 1; i <= 5; i++) {
//   console.log(40 - ${i} ning kvadrati: ${i*i});
// }
// // math misollari
// // 41
// // function tasodifiySon() {
// //     let son = Math.floor(Math.random() * 51);
// //     return son;
// // }
// // console.log(tasodifiySon());

// // // 42
// // function engKattaSon(a, b, c) {
// //     return Math.max(a, b, c);
// // }

// // console.log(engKattaSon(12, 45, 33));

// // // 43
// // function engKichikSon(a, b, c, d, e) {
// //     return Math.min(a, b, c, d, e);
// // }

// // console.log(engKichikSon(18, 3, 25, 7, 10));

// // // 44
// // function kvadratIldiz(son) {
// //     return Math.sqrt(son);
// // }

// // console.log(kvadratIldiz(81));

// // // 45
// // let son = 7.8;
// // let pastgaYaxlitlangan = Math.floor(son);

// // console.log(pastgaYaxlitlangan);

// // 46
// // let son = 9.4;
// // let yaxlitlangan = Math.round(son);

// // console.log(yaxlitlangan); 

// // 47
// // let manfiySon = -10;
// // let musbatSon = Math.abs(manfiySon);

// // console.log(musbatSon);

// // // 48.
// // let a=Number(prompt("birinchi sonni kiriting"));
// // let b=Number(prompt("ikkinchi sonni kiriting"));

// // function add() {
// //     return console.log(a+b);
// // }
// // add();

// // // 49
// // let a=Number(prompt("sonni kiriting"));
// // function increase() {

// //     return console.log(Math.pow(a , 2));
// // }
// // increase()

// // 50

// // let ism = prompt("ismingizni kiriting");
// // function hello () {
// //     console.log(ism + " " + "hello")
// // }
// // hello()

// // 51
// // let a = Number(prompt("Sonni kiriting"));
// // function ildiz() {
// //     return console.log(Math.sqrt(a));
// // }
// // ildiz();

// // 52
// // let yosh = Number(prompt("Yoshingizni kiriting"));
// // function Yosh() {
// //     if (yosh < 18) {
// //         console.log("Kirish mumkin emas");
// //     } else {
// //         console.log("Kirish mumkin");
// //     }
// // }
// // Yosh();

// // 53
// // let n = Number(prompt("n ni kiriting"));
// // let sum = 0;
// // function yigindi() {
// //     for (let i = 1; i <= n; i++) {
// //         sum += i;
// //     }
// //     console.log(sum);
// // }
// // yigindi();

// // 54
// // function topIkkiKattaSon(a, b, c) {
// //     let sonlar = [a, b, c];
// //     sonlar.sort((x, y) => y - x); // kamayish tartibida saralash
// //     return [sonlar[0], sonlar[1]];
// // }
// // console.log(topIkkiKattaSon(5, 9, 3)); 

// // 55
// // function faktorial(n) {
// //     if (n < 0) {
// //         return "Manfiy son uchun faktorial mavjud emas";
// //     }
// //     let natija = 1;
// //     for (let i = 1; i <= n; i++) {
// //         natija *= i;
// //     }
// //     return natija;
// // }
// // console.log(faktorial(5)); 

// // //  56
// //  function toqYokiJuft(n) {
// //     if (n % 2 === 0) {
// //         return "Juft";
// //     } else {
// //         return "Toq";
// //     }
// // }
// // console.log(toqYokiJuft(7));

// // 57. Revers (orqaga aylantirish)
// function reverseString(str) {
//   let res = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     res += str[i];
//   }
//   return res;
// }
// // console.log(reverseString("hello")); // "olleh"

// // 58. Fibonacci ketma-ketligi (n ta element)
// function fibonacci(n) {
//   let fib = [0, 1];
//   for (let i = 2; i < n; i++) {
//     fib[i] = fib[i - 1] + fib[i - 2];
//   }
//   return fib.slice(0, n);
// }
// // console.log(fibonacci(10)); // [0,1,1,2,3,5,8,13,21,34]

// // 59. Anagrammiya tekshirish (harflar soni va turi teng bo‘lishi kerak)
// function isAnagram(str1, str2) {
//   let normalize = s => s.toLowerCase().split('').sort().join('');
//   return normalize(str1) === normalize(str2);
// }
// // console.log(isAnagram("listen", "silent")); // true
// // console.log(isAnagram("hello", "bello")); // false

// // 60. Palindrom tekshirish
// function isPalindrome(str) {
//   let normalized = str.toLowerCase();
//   for (let i = 0; i < normalized.length / 2; i++) {
//     if (normalized[i] !== normalized[normalized.length - 1 - i]) return false;
//   }
//   return true;
// }
// // console.log(isPalindrome("madam")); // true
// // console.log(isPalindrome("hello")); // false

// // 61. Harflar va raqamlar sonini hisoblash
// function countCharsAndDigits(str) {
//   let letters = 0, digits = 0;
//   for (let ch of str) {
//     if (/[a-zA-Z]/.test(ch)) letters++;
//     else if (/[0-9]/.test(ch)) digits++;
//   }
//   return {letters, digits};
// }
// // console.log(countCharsAndDigits("JavaScript123")); // {letters: 10, digits: 3}

// // 62. Yoshni tekshirish va guruhga ajratish
// function ageGroup(age) {
//   if (age >= 0 && age <= 12) return "Bola";
//   if (age >= 13 && age <= 19) return "O'smir";
//   if (age >= 20 && age <= 64) return "Katta";
//   if (age >= 65) return "Keksalar";
//   return "Noto‘g‘ri yosh";
// }
// // console.log(ageGroup(25)); // "Katta"

// // 63. Valyuta konversiyasi (1 USD = 10500 UZS)
// function convertCurrency(amount, toCurrency) {
//   const rates = { UZS: 10500, USD: 1, EUR: 0.9 };
//   if (!(toCurrency in rates)) return "Noto‘g‘ri valyuta";
//   if (toCurrency === "USD") return amount; // USD to USD
//   return amount * rates[toCurrency];
// }
// // console.log(convertCurrency(1, "UZS")); // 10500

// // 64. Sonlar orasidagi eng katta farq
// function maxDifference(a, b) {
//   if (a === b) return "Farq yo‘q";
//   return Math.abs(a - b);
// }
// // console.log(maxDifference(10, 4)); // 6

// // 65. Birinchi juft raqamni topish
// function firstEvenNumber(arr) {
//   for (let num of arr) {
//     if (num % 2 === 0) return num;
//   }
//   return null;
// }
// // console.log(firstEvenNumber([1,3,5,6,7])); // 6

// // 65 (qayta raqamlangan). Matnni faqat katta harflarni ajratish
// function extractUppercase(str) {
//   let res = "";
//   for (let ch of str) {
//     if (ch >= 'A' && ch <= 'Z') res += ch;
//   }
//   return res;
// }
// // console.log(extractUppercase("JavaScript String Metodlari")); // "JSSM"

// // 66. Ma’lum belgi indeksini topish
// function firstIndexOfChar(str, char) {
//   return str.indexOf(char);
// }
// // console.log(firstIndexOfChar("javascript string metodlari", "s")); // 4

// // 67. Qidiruv amalga oshirish ("string" so‘zi bor-yo‘qligi)
// function containsSubstring(str, substr) {
//   return str.includes(substr);
// }
// // console.log(containsSubstring("javascript string metodlari", "string")); // true

// // 68. Matndan substring kesib olish
// function substringFrom(str, substr) {
//   let idx = str.indexOf(substr);
//   if (idx === -1) return "";
//   return str.substring(idx, idx + substr.length);
// }
// // console.log(substringFrom("javascript string metodlari", "metodlari")); // "metodlari"

// // 69. Matnni har bir belgisini ikki marta takrorlash
// function doubleChars(str) {
//   let res = "";
//   for (let ch of str) {
//     res += ch + ch;
//   }
//   return res;
// }
// // console.log(doubleChars("JavaScript")); // "JJaavvaaSSccrriipptt"

// // 70. Ma'lum belgini almashtirish ("i" ni "1" ga)
// function replaceChar(str, oldChar, newChar) {
//   return str.split(oldChar).join(newChar);
// }
// // console.log(replaceChar("javascript string metodlari", "i", "1")); // "javascr1pt str1ng metodlar1"

// // 71. Matndagi har bir belgi va uning indeksi
// function printCharsWithIndex(str) {
//   for (let i = 0; i < str.length; i++) {
//     console.log(Index: ${i}, Char: ${str[i]});
//   }
// }
// // printCharsWithIndex("JavaScript");

// // 72. Matnni "string" dan keyin ajratib olish
// function substringAfter(str, substr) {
//   let idx = str.indexOf(substr);
//   if (idx === -1) return "";
//   return str.substring(idx + substr.length);
// }
// // console.log(substringAfter("javascript string metodlari", "string")); // " metodlari"

// // 73. Matnni 15 belgidan qisqartirish va ... qo‘shish
// function truncateString(str, maxLen = 15) {
//   if (str.length <= maxLen) return str;
//   return str.substring(0, maxLen - 3) + "...";
// }
// // console.log(truncateString("javascript string metodlari")); // "javascript str..."

// // 74. String ichida "java" qayerdan boshlanishi
// function indexOfSubstring(str, substr) {
//   return str.indexOf(substr);
// }
// // console.log(indexOfSubstring("javascript string metodlari", "java")); // 0

// // 75. Boshidan va oxiridan bo‘sh joylarni olib tashlash
// function trimSpaces(str) {
//   return str.trim();
// }
// // console.log(trimSpaces(" javascript string metodlari ")); // "javascript string metodlari"

// // 77. ASCII kodini olish ("S" harfi)
// function asciiCode(char) {
//   return char.charCodeAt(0);
// }
// // console.log(asciiCode("S")); // 83

// // 78. 6-joydagi probelni "_" bilan almashtirish
// function replaceCharAt(str, index, newChar) {
//   if (index < 0  index >= str.length) return str;
//   return str.substring(0, index) + newChar + str.substring(index + 1);
// }
// // console.log(replaceCharAt("hello world", 5, "_")); // "hello_world"

// // 79. Matnni teskari chiqarish for loop yordamida
// function reverseWithLoop(str) {
//   let res = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     res += str[i];
//   }
//   return res;
// }
// // console.log(reverseWithLoop("JavaScript")); // "tpircSavaJ"

// // 80. "a" harfi necha marta ishlatilgan
// function countChar(str, char) {
//   let count = 0;
//   for (let ch of str) {
//     if (ch === char) count++;
//   }
//   return count;
// }
// // console.log(countChar("javascript string metodlari", "a")); // 3

// // 81. Ikki matnni birlashtirish
// function concatStrings(str1, str2) {
//   return str1 + str2;
// }
// // console.log(concatStrings("JavaScript", "Metodlari")); // "JavaScriptMetodlari"

// // 82. Matndagi birinchi va oxirgi belgini olib tashlash
// function removeFirstLastChar(str) {
//   if (str.length <= 2) return "";
//   return str.substring(1, str.length - 1);
// }
// // console.log(removeFirstLastChar("JavaScript")); // "avaScrip"

// // 83. Matndagi birinchi uchta belgini qaytarish
// function firstThreeChars(str) {
//   return str.substring(0, 3);
// }
// // console.log(firstThreeChars("Metodlari")); // "Met"

// // 84. Matndagi barcha "e" harflarini olib tashlash
// function removeChar(str, char) {
//   return str.split(char).join("");
// }
// // console.log(removeChar("JavaScript Metodlari", "e")); // "JavaScript Mtodlari"

// // 85. Katta va kichik harflarni almashtirish
// function swapCase(str) {
//   let res = "";
//   for (let ch of str) {
//     if (ch >= 'a' && ch <= 'z') res += ch.toUpperCase();
//     else if (ch >= 'A' && ch <= 'Z') res += ch.toLowerCase();
//     else res += ch;
//   }
//   return res;
// }
// // console.log(swapCase("JavaScript")); // "jAVAsCRIPT"

// // 86. Stringni 20 ga teng qilib * bilan to‘ldirish
// function padString(str, length = 20) {
//   if (str.length >= length) return str;
//   return str + "*".repeat(length - str.length);
// }
// // console.log(padString("JavaScript")); // "JavaScript**********"

// // 87. Oxirgi 3 harfni *** bilan almashtirish
// function replaceLastThree(str) {
//   if (str.length < 3) return "***";
//   return str.substring(0, str.length - 3) + "***";
// }
// // console.log(replaceLastThree("JavaScript")); // "JavaScr***"

// // 88. Matnni katta-kichik harflar aralashmasiga o‘zgartirish
// function alternatingCase(str) {
//   let res = "";
//   for (let i = 0; i < str.length; i++) {
//     res += i % 2 === 0 ? str[i].toUpperCase() : str[i].toLowerCase();
//   }
//   return res;
// }
// // console.log(alternatingCase("JavaScript")); // "JaVaScRiPt"

// // 89. "a" harflarini "@" bilan almashtirish
// function replaceAllChar(str, oldChar, newChar) {
//   return st

// r.split(oldChar).join(newChar);
// }
// // console.log(replaceAllChar("JavaScript String Metodlari", "a", "@")); // "J@v@Script String Metodl@ri"

// // 90. Matndan faqat unli harflarni ajratib olish
// function extractVowels(str) {
//   let vowels = "aeiouAEIOU";
//   let res = "";
//   for (let ch of str) {
//     if (vowels.includes(ch)) res += ch;
//   }
//   return res;
// }
// // console.log(extractVowels("JavaScript")); // "aai"

// // 91. Har bir belgining necha marta uchrashganini hisoblash
// function charFrequency(str) {
//   let freq = {};
//   for (let ch of str) {
//     freq[ch] = (freq[ch]  0) + 1;
//   }
//   return freq;
// }
// console.log(charFrequency("JavaScript"));