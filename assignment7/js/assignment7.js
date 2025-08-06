let student = {
    name: "Similoluwa Ogunyemi",

    age: 18,

    subjects: {
        subject1: "Maths-90",
        subject2: "English-80"
    }
}

console.log(student.name);

console.log(student.subjects.subject2)

let keys = Object.keys(student);
console.log(keys);

let values = Object.values(student);
console.log(values);

let entries = Object.entries(student);
console.log(entries);

let validateSchool = Object.hasOwnProperty("School");
console.log(validateSchool);