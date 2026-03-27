// javascriptde deyisen teyin etme yollari:
var firstName;

console.log("birinci: ", firstName)
/**
 * Burada, deyisen adi firstName
 * value(deyeri ise) Emil
 * deyise let ile teyin olunub
 * 
 * deyiseni teyin etmeyin 3yolu var: let, var, const
 */

firstName = "Rasif";

console.log("ikinci: ", firstName)



const a = 100;
const b = 4;
console.log("cavab:", a / b)

// ----------------------------------------------------
console.log("----------------------------------------------------")
let surName = null;
console.log(typeof surName)


// Alert, prompt, confirm
const userName = prompt("Adinizi daxil edin: ", "Rasif")
const password = prompt("Parolu deee: ")
console.log("cavab bele idi: ", userName)
if (userName.length === 0) {
    alert("Zehmet olmasa adinizi yeniden daxil edin!")
} else {
    alert("Xos geldiniz " + userName)
}


// JavaScript-de data types:

/**
 * 2yere bolunur:(
 * Primitive ve Referens
 * 
 * Primitive: string, number, boolean(true, false), null(bos demekdir), undefined(teyin edilmeyib demekdir), bigInt, Symbol
 * 
 * Referens: array(massiv), object(obyektler), functions(funksiyalar)
 */

let contact = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '(408)-555-9999',
    address: {
        building: '4000',
        street: 'North 1st street',
        city: 'San Jose',
        state: 'CA',
        country: 'USA'
    }
}
console.log(contact)
"use strict";

let age = prompt('How old are you?', 100);

alert(`You are ${age} years old!`);
