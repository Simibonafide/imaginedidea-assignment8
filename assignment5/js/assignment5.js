let car = {
    brand: "BMW",

    model: "M50",

    year: 2025,

    color: "Gray",
}

console.log(car.brand);

console.log(car.model);

console.log(car["year"]);

console.log(car["color"]);

car.engine = "TwinPower",
    console.log(car.engine);

car.color = "Black",
    console.log(car.color);

delete car.year;
console.log(car.year);

let keys = Object.keys(car);
console.log(keys);

let values = Object.values(car);
console.log(values);

let entries = Object.entries(car);
console.log(entries);

let validatePrice = Object.hasOwnProperty("price");
console.log(validatePrice);