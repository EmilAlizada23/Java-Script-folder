// let reqem = Number(prompt("Bir il sec!"))
// if (isNaN(reqem)) {
//     alert("zehmet olmasa il daxil edin")
// } else {
//     if (reqem % 4 == 0) {
//         alert("bu ilde 28 gun olur")
//     } else {
//         alert("bu ilde 28 gunden cox gun olur")
//     }
// }
// let x = 10;
// let y = 3;
// console.log("x - y: ", x - y); // 7
// console.log("x + y: ", x + y); // 13
// console.log("x * y: ", x * y); // 30
// console.log("x / y: ", x / y); // 3
// console.log("x % y: ", x % y); // 1
// console.log("x ** y: ", x ** y); // 1000


// let a = 3;
// a; // a = a + 1;
// console.log(a++) // 3
// console.log(++a) // 5


// ======= Tasks =========
// let a = 1, b = 1;

// let c = ++a; // 2
// let d = b++; // 1
// console.log(c,d)

// Muqayiseler:
// === , ==
// console.log("2" == 2); // true
// console.log("2" === 2); // false


// console.log("Emil" > "Elsad")
// console.log(Boolean("rasif")); // ?
// console.log(Number("0001010")) // ?
// console.log(0 == false) // true
// console.log(0 === false) // false
// console.log("" == false) // false
// console.log(" " == 1) // true - false
// console.log(false === false) // true

// ================= Tapsiriq1 ====================
// let x = Number(prompt("birinci evin reqemini daxil edin"))
// let y = Number(prompt("ikinci evin reqemini daxil edin"))
// if (x < 0 || y < 0) {
//     alert("Natural eded daxil edin!")
// } else {
//     if (x % 2 == 0 && y % 2 == 0) {
//         alert("1")
//     } else {
//         alert("0")
//     }
// }


// ================= Tapsiriq2 ====================
// let m = Number(prompt("Qizlarin sayini qeyd edin"))
// let n = Number(prompt("Oxlanlarin sayini qeyd edin"))
// let k = Number(prompt("Otaqdaki yerlerin sayi"))
// if (m < 0 || n < 0 || k < 0) {
//     alert("zehmet olmasa natural reqem daxil edin!")
// }
// else {
//     a = Math.ceil(m / k)
//     b = Math.ceil(n / k)
//     console.log(m / k)
//     console.log(n / k)
//     console.log(a, b)
//     alert(a + b)
// }



// ================= Tapsiriq3 ====================

// let a = Number(prompt("Oğlan(!) larin sayini qeyd edin"))
// let b = Number(prompt("Qizlarin sayini qeyd edin"))
// if (a < 0 || b < 0) {
//     alert("Zəhmət olarsa natural ədəd yazın3>")
// }
// else {
//     alert(a + b)
// }

// ================= Tapsiriq4 =====================

// let a = Number(prompt("1 ci qarpiz"))
// let b = Number(prompt("2 ci qarpiz"))
// let c = Number(prompt("3 ci qarpiz"))
// let d = Number(prompt("4 ci qarpiz"))
// let e = Number(prompt("5 ci qarpiz"))

// if (a < 0 || b < 0 || c < 0 || d < 0 || e < 0) {
//     alert("Zehmet olmasa natural bir reqem daxil edin!!")
// }
// else {
//     let maxNum = Math.max(a, b, c, d, e)
//     let minNum = Math.min(a, b, c, d, e)
//     console.log(maxNum, minNum)
//     alert(`Max number: ${maxNum}, Min number: ${minNum}`)
// if(a > b && a > c && a > d && a > e)
//     alert("1")
// if(b > a && b > c && b > d && b > e)
//     alert("2")
// if(c > a && c > b && c > d && c > e)
//     alert("3")
// if(d > a && d > b && d > c && d > e)
//     alert("4")
// if(e > a && e > b && e > d && e > c)
//     alert("5")
// // ===================
//  if(a < b && a < c && a < d && a < e)
//     alert("1")
// if(b < a && b < c && b < d && b < e)
//     alert("2")
// if(c < a && c < b && c < d && c < e)
//     alert("3")
// if(d < a && d < b && d < c && d < e)
//     alert("4")
// if(e < a && e < b && e < d && e < c)
//     alert("5")
// }


// let qarpizSayi = Number(prompt("zehmet olmasa qarpiz sayini daxil edin"))
// let qarpizlar = [];
// for (let i = 0; i < qarpizSayi; i++) {
//     let yeniQarpiz = Number(prompt("qarpizin olcusunu daxil edin: "))
//     qarpizlar.push(yeniQarpiz)
// }

// let enBoyuk = Math.max(...qarpizlar)
// let enKicik = Math.min(...qarpizlar)

// alert(`Max number: ${enBoyuk}, Min number: ${enKicik}`)

// ------------------------Tapsiriq6-----------------

// let n = Number(prompt("zehmet olmasa otaq sayni qeyd edin"))
// let m = Number(prompt("zehmet olmasa insan sayni qeyd edin"))

// if( otaqsayi < 0 && insansayi < 0){
//     alert("zehmet olmasa natural eded daxil edin:)")
// }
// else{
//     Cavab = (n - 1) * m * 3
//     alert("Cavab")

// }

// ------------------------Tapsiriq7-------------
//  let a = Number(prompt("Qablari yumaq nece saat cekecek"))
//  let b = Number(prompt("Menzili supurmek nece saat cekecek"))
//  let c = Number(prompt("Ana gelene qeder baciya baxmaq ne qeder cekecek"))

//  if (a < 0 && b < 0 && c < 0) {
//      alert("Zehmet olmasa natural eded daxil edin!!")
//  }
//  else{
//      if (a < b && a < c)
//          alert("En qisa is qablari yumaqdur")
//      if (b < a && b < c)
//          alert("En qisa is menzili supurmekdir")
//      if (c < a && c < b)
//          alert("En qisa is Ana gelene qeder baciya baxmaqdir")
//  }

// ------------------------Tapsiriq9--------------

// let ededsayi = Number(prompt("Nece eded daxil etmek isteyirsiz?")) // -5

// for (let i = 1; i <= ededsayi; i++) { // shows 0, then 1, then 2
//     let a = prompt("eded daxil edin"); // 1-> 2, 2-> -4, 3-> 15
//     console.log(a)

//     if (a % 2 == 0) {
//         alert("Is even")
//     }
//     else {
//         alert("is odd")
//     }
// }

// -----------------------Tapsiriq10-------------------

// let N = Number(prompt("Gün sayını daxil et (200-dən az):"))

// if (N < 0) {
//     alert("Zəhmət olmasa natural ədəd daxil edin")
// }
// else {
//     N = N(10 ** N) / 2
// }
// -----------------------Tapsiriq11---------------------
// let n = Number(prompt("Umumi sari qeyd edin"))
// let a = Number(prompt("Sari ve mavi sarlarin sayini qeyd edin"))
// let b = Number(prompt("Qirmiz ve mavi sarlarin qeyd edin"))
// if (n,a,b < 0){
//     alert("zehmet olmasa natural eded daxil edin")
// }
//   Mavi = a + b - n
//   alert(Mavi)
//   Qirmizi = b - Mavi
//   alert(Qirmizi)
//   Sari = a - Mavi
//   alert(Sari)
// -----------------------Tapsiriq12---------------------
// let a = Number(prompt("Ümumi Maraton yariscilarini qeyd edin"))
// let b = Number(prompt("Yarisdan CIxanlari qeyd edin."))
//     c = a - b
//     alert(c)
// -----------------------Tapsiriq13----------------------
// let a = Number(prompt("Hundurluyu Qeyd edin"))
// let b = Number(prompt("Emsali Qeyd edin"))
//  a / b < 0
//---- tapsiriqlar => 109, 248, 256, 273, 280
// -----------------------Tapsiriq248----------------------
// let a = Number(prompt("Axacin birinci budaqinda nece yarpaq var?"))
// for (let i = a; i <= a * 4 + 1; i++)
//     alert(i)
// -----------------------Tapsiriq273----------------------
// let a = Number(prompt("Ededi daxil edin"))
// let b = Number(prompt("Ededin kubunu daxil edin"))
// let c = Number(prompt("Ededin bolunenini daxil edin"))
// hasil = a ** b
// cavab = hasil % c
// alert(cavab)
//------------------------Tapsiriq280----------------------
// let b = Number(prompt("Nece litirlik Qablarda temizlemek istiyirsiz?"))
// let a = Number(prompt("Meydancani nece gune temizlemek istiyirsiz?"))
// cavab = a % b
// alert(cavab)



//------------------------Tapsiriq1----------------------
// console.log("My name is Murad")
//------------------------Tapsiriq2----------------------
//  let contact = {
//     Name: 'Emil',
//  }
// console.log(contact)
//------------------------Tapsiriq3----------------------
// person,console
//------------------------Tapsiriq4----------------------
// let book = {
//     bookPrice: '12m',
//     bookAmount: '134 ədəd'
// }
//------------------------Tapsiriq5----------------------
// let a = Number(prompt("Km daxil edin"))
// Cavab = Math.ceil(a / 3,6)
// alert(Cavab)
//------------------------Tapsiriq6----------------------
// let a = Number(prompt("Hansi ilde doxulmusan"))
// Cavab = (2026 - a) * 365
// alert(Cavab)
//------------------------Tapsiriq7----------------------
// let a = Number(prompt("Bir reqem daxil edin"))
// Cavab1 = a ** 5
// Cavab2 = a / 3
// alert(Cavab1)
// alert(Cavab2)
//------------------------Tapsiriq8----------------------
// let a = (prompt("Adinizi Qeyd Edin"))
// let b = (prompt("Soyadınızı Qeyd Edin"))
// alert("Xos geldin")
// alert(a)
// alert(b)
//-----------------------Tapsiriq9-----------------------
// let a = (prompt("Adinizi Qeyd Edin"))
// alert("sizi bir daha gormeyimize sadiq " + a)
//-----------------------Tapsiriq10----------------------
// let ad = prompt("Adını yaz")
// let herfSayi = ad.length
// alert("Adındakı hərflərin sayı: " + herfSayi)
//-----------------------Tapsiriq11----------------------
// let tamad = prompt("Tam adını yaz:")

// let words = tamad.split(" ")
// let ceviri = ""

// for (let i = 0; i < words.length; i++) {
//     ceviri += words[i][0].toUpperCase()
// }

// alert("Baş hərflər: " + ceviri)
//----------------------Tapsiriq12------------------------
// let a = (prompt("Adinizi daxi edin"))
// let b = (prompt("Soyadinizi daxil edin"))
// alert("Salam " + b + a)
//----------------------Tapsiriq13------------------------
// let a = (prompt("Adinizi Daxil Edin"))
// console.log("Salam ," + a)
//----------------------Tapsiriq14------------------------
// let a = Number(prompt("Birinci Ededi Daxil Edin"))
// let b = Number(prompt("Ikincici Ededi Daxil Edin"))
// Cavab1 = a + b
// Cavab2 = a - b
// Cavab3 = a * b
// Cavab4 = a / b
// console.log(
//     Cavab1,
//     Cavab2,
//     Cavab3,
//     Cavab4,
// )// 1) 1
// --------------------Tapsiriq15------------------------
// let a = 12345
// let b = 98765

// let hasil = (a * b).toString()

// let altincireqem = hasil[5]

// console.log("Nəticə:", hasil);
// console.log("6-cı rəqəm:", altincireqem)
// --------------------Tapsiriq16------------------------
// 1) 1
// 2) -1
// 3) 1
// 4) 2
// 5) 9px
// 6) ?
// 7) 2
// 8) Nanpx
// 9) Infinity
// 10) -95
// 11) -14
// 12) 1
// 13) NaN
// --------------------Tapsiriq17------------------------
// alert("Zahmet olmasa 4 Reqem Daxil edin")
// let a = Number(prompt("1 ci eded"))
// let b = Number(prompt("2 ci eded"))
// let c = Number(prompt("3 ci eded"))
// let e = Number(prompt("4 ci eded"))
// Cavab = a + b + c + e
// alert(Cavab)
// --------------------Tapsiriq18------------------------
// let a = (prompt("Adinizi Daxil Edin"))
// alert("Salam " + a)
// --------------------Tapsiriq19------------------------
//  ?
// --------------------Tapsiriq20------------------------
//  let a = Number(prompt("Maişinizi Daxil Edin(Basib Baxlamayin)"))
//  Cavab = Math.ceil((a * 100) / 1300)
//  alert(Cavab)
// --------------------Tapsiriq21------------------------
// let tamad = prompt("Tam adını yaz:")

// let words = tamad.split(" ")
// let ceviri = ""

// for (let i = 0; i < words.length; i++) {
//      ceviri += words[i][0].toUpperCase()
// }
// alert("Baş hərflər: " + ceviri)
//--------------------Tapsiriq22------------------------
// Qaqa Men neyem Beyem Get vurda calculatora faiz derecesini nece tapim??
//--------------------Tapsiriq24------------------------
// let a = Number(prompt("Nece yasiniz var?"))
// if (a < 18) {
//     alert("Access denied")
// }
// else  {
//     alert("Access granted")
// }
//--------------------Tapsiriq25------------------------
//?
//--------------------Tapsiriq26------------------------
// let reqem = Number(prompt("Bir il sec!"))
// if (isNaN(reqem)) {
//     alert("zehmet olmasa il daxil edin")
// } else {
//     if (reqem % 4 == 0) {
//         alert("bu il qisa ildir")
//     } else {
//         alert("bu il qisa il deyl")
//     }
// }
//--------------------Tapsiriq27------------------------
// ?
//--------------------Tapsiriq28------------------------
// let a = (prompt("Cinsinizi Daxil Edin (Mecbur deildir)"))
// a = ("M")
// alert("Cinsiniz Kisidir");

// a = ("F") 
// alert("Cinsiniz Qadindir") ??????
//--------------------Tapsiriq29------------------------
// let a = Number(prompt("Ayin nomresini daxil edin"))
// a = (1) (alert("Yanvar"))
// a = (2) (alert("Fevral"))
// a = (3) (alert("Mart"))
// a = (4) (alert("Aprel"))
// a = (5) (alert("May"))
// a = (6) (alert("Iyun"))
// a = (7) (alert("Iyul"))
// a = (8) (alert("Avqust"))
// a = (9) (alert("Sentyabr"))
// a = (10) (alert("Oktyabr"))
// a = (11) (alert("Noyabr"))
// a = (12) (alert("Dekabr"))   ??????????
//--------------------Tapsiriq30------------------------
// ??
//--------------------Tapsiriq31------------------------
// 8 ve 16
//--------------------Tapsiriq32------------------------
// 6 vee 3 ve 2 ve 11 ve 17
//--------------------Tapsiriq33------------------------
// ?? sehvdi mencee
//--------------------Tapsiriq34------------------------
// ??
//--------------------Tapsiriq35------------------------
// 8 ? suali basa dusmedim
//--------------------Tapsiriq36------------------------
// let ededsayi = Number(prompt("Nece eded daxil etmek isteyirsiz?")) // -5

// for (let i = 1; i <= ededsayi; i++) { 
//     let a = prompt("eded daxil edin"); 
//     console.log(a)

//     if (a % 2 == 0) {
//         alert("cut ededdir")
//     }
//     else {
//         alert("cut eded deyil")
//     }
// }
//--------------------Tapsiriq37------------------------
// let a = Number(prompt("Kvadratin terefini daxil edin"))
// Sahe = a * a
// Perimetr = a + a + a + a
// alert("Sahe:" + Sahe)
// alert("Perimetr:" + Perimetr)
//--------------------Tapsiriq38------------------------
// Math.random(a)
// alert(a) ??

//--------------------2 ci hisse -----------------------
// let a = Number(prompt("Iki reqemli eded daxil edin")) // 15

// while(a < 100) {
//     a = a +7;
//     console.log("a: ", a)
// }

// do {
//   a = a + 7;
//   console.log("a: ", a)
// } while (a < 100);

// alert(a)
//-------------------Tapsiriq2--------------------------
// let N = Number(prompt("Nece cumle istiyirsiz")) // 10
// let i = 0
// while(i <= N) {
//   alert("I know how to use cycles")
//   i++ ; 
// }
//------------------Tapsiriq3---------------------------
// let i = Number(prompt("3 reqemli eded daxil edin"))  // 104
// while(i < 999)  {
//    if (i % 10 === 0) {
//         console.log("i: ", i)
//    }

//    i++;
// }

//------------------Tapsiriq4----------------------------
// let i = Number(prompt("2 reqemli eded daxil edin")) // 12
// let cem = 0;
// while (i < 100 && i > 9) { // 15
//     if(i % 2 != 0) {
//         cem = cem + i
//     }

//     i++;
// }
// console.log("cem: ", cem)
//------------------Tapsiriq7----------------------------
// let hasil = 1;
// for(let i = 1; i <= 10; i++){
//     hasil *= i
// }
// console.log("hasil: ", hasil)
//-------------------Tapsiriq8---------------------------
// let a = prompt("Zehmet olmasa metin daxil etin");

// let tersi = a.split("").reverse().join("");

// alert("Tərsi: " + tersi);
//-------------------Tapsiriq9----------------------------

//-----------------------------------
//let m = Number(prompt("Qizlarin sayini qeyd edin"))
// let n = Number(prompt("Oxlanlarin sayini qeyd edin"))
// let k = Number(prompt("Otaqdaki yerlerin sayi"))
// if (m < 0 || n < 0 || k < 0) {
//     alert("zehmet olmasa natural reqem daxil edin!")
// }
// else {
//     a = Math.ceil(m / k)
//     b = Math.ceil(n / k)
//     console.log(m / k)
//     console.log(n / k)
//     console.log(a, b)
//     alert(a + b)
// }
//---------------------------------------
let a = Number(prompt("Oğlan(!) larin sayini qeyd edin"))
let b = Number(prompt("Qizlarin sayini qeyd edin"))
if (a < 0 || b < 0) {
    alert("Zəhmət olarsa natural ədəd yazın3>")
}
else {
    alert(a + b)
}
//---------------------------------------
// let n = Number(prompt("zehmet olmasa otaq sayni qeyd edin"))
// let m = Number(prompt("zehmet olmasa insan sayni qeyd edin"))

// if( otaqsayi < 0 && insansayi < 0){
//     alert("zehmet olmasa natural eded daxil edin:)")
// }
// else{
//     Cavab = (n - 1) * m * 3
//     alert("Cavab")

// }
//----------------------------------------
// let n = Number(prompt("zehmet olmasa otaq sayni qeyd edin"))
// let m = Number(prompt("zehmet olmasa insan sayni qeyd edin"))

// if( otaqsayi < 0 && insansayi < 0){
//     alert("zehmet olmasa natural eded daxil edin:)")
// }
// else{
//     Cavab = (n - 1) * m * 3
//     alert("Cavab")

// }
//----------------------------------------
//  let a = Number(prompt("Qablari yumaq nece saat cekecek"))
//  let b = Number(prompt("Menzili supurmek nece saat cekecek"))
//  let c = Number(prompt("Ana gelene qeder baciya baxmaq ne qeder cekecek"))

//  if (a < 0 && b < 0 && c < 0) {
//      alert("Zehmet olmasa natural eded daxil edin!!")
//  }
//  else{
//      if (a < b && a < c)
//          alert("En qisa is qablari yumaqdur")
//      if (b < a && b < c)
//          alert("En qisa is menzili supurmekdir")
//      if (c < a && c < b)
//          alert("En qisa is Ana gelene qeder baciya baxmaqdir")
//  }
//----------------------------------------
// let ededsayi = Number(prompt("Nece eded daxil etmek isteyirsiz?")) // -5

// for (let i = 1; i <= ededsayi; i++) { //Bunu uxardan baxib yazdim xetrine deymesin
//     let a = prompt("eded daxil edin"); 
//     console.log(a)

//     if (a % 2 == 0) {
//         alert("Is even")
//     }
//     else {
//         alert("is odd")
//     }
// }
//----------------------------------------
// let N = Number(prompt("Gün sayını daxil et (200-dən az):"))

// if (N < 0) {
//     alert("Zəhmət olmasa natural ədəd daxil edin")
// }
// else {
//     N = N(10 ** N) / 2
// }
//------------------------------------------
// let e = Number(prompt("Umumi sari qeyd edin"))
// let c = Number(prompt("Sari ve mavi sarlarin sayini qeyd edin"))
// let z = Number(prompt("Qirmiz ve mavi sarlarin qeyd edin"))
// if (n,a,b < 0){
//     alert("zehmet olmasa natural eded daxil edin")
// }
//   Mavi = c + z - e
//   alert(Mavi)
//   Qirmizi = z - Mavi
//   alert(Qirmizi)
//   Sari = c - Mavi
//   alert(Sari)
//---------------------------------------------
// let a = Number(prompt("Ümumi Maraton yariscilarini qeyd edin"))
// let b = Number(prompt("Yarisdan CIxanlari qeyd edin."))
//     c = a - b
//     alert(c)