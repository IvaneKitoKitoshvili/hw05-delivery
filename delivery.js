/*
  Delivery Calculator

  პროგრამა ითვლის მიტანის საფასურს.

  წესები:
  1. წევრებისთვის მიტანა უფასოა.
  2. 50 ლარის ან მეტი შეკვეთისთვის მიტანა უფასოა.
  3. სხვა შემთხვევაში:
     3 ლარი + 0.5 ლარი ყოველ კილომეტრზე.
*/

// ==============================
// TEST 1 - წევრი
// ==============================

// data
const orderTotal1 = 20;
const distance1 = 5;
const isMember1 = true;

// calculation
let deliveryFee1 = 3 + distance1 * 0.5;

// decision
if (isMember1 === true || orderTotal1 >= 50) {
  deliveryFee1 = 0;
} else {
  deliveryFee1 = 3 + distance1 * 0.5;
}

// result
console.log(
  `ტესტი 1: შეკვეთა ${orderTotal1} ლარი, მანძილი ${distance1} კმ, მიტანის საფასური ${deliveryFee1} ლარი.`
);


// ==============================
// TEST 2 - დიდი შეკვეთა
// ==============================

// data
const orderTotal2 = 60;
const distance2 = 8;
const isMember2 = false;

// calculation
let deliveryFee2 = 3 + distance2 * 0.5;

// decision
if (isMember2 === true || orderTotal2 >= 50) {
  deliveryFee2 = 0;
} else {
  deliveryFee2 = 3 + distance2 * 0.5;
}

// result
console.log(
  `ტესტი 2: შეკვეთა ${orderTotal2} ლარი, მანძილი ${distance2} კმ, მიტანის საფასური ${deliveryFee2} ლარი.`
);


// ==============================
// TEST 3 - პატარა შეკვეთა შორს
// ==============================

// data
const orderTotal3 = 30;
const distance3 = 10;
const isMember3 = false;

// calculation
let deliveryFee3 = 3 + distance3 * 0.5;

// decision
if (isMember3 === true || orderTotal3 >= 50) {
  deliveryFee3 = 0;
} else {
  deliveryFee3 = 3 + distance3 * 0.5;
}

// result
console.log(
  `ტესტი 3: შეკვეთა ${orderTotal3} ლარი, მანძილი ${distance3} კმ, მიტანის საფასური ${deliveryFee3} ლარი.`
);