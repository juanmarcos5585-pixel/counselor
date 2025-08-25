/*console.log("hello world");
let age = 14;
console.log(age);
is_noon = false;
let city = Lagos;
console.log(typeof city);
let population = 20000;
console.log(typeof population);
let is_capital = false;
console.log(typeof is_capital);
let x = 10;
let y = 3;
console.log(x + y);
console.log(x < y);
console.log(x > 5 && y < 5);
function greet(name) {
  return "hello" + name;
}
console.log(greet("mark"));
function add(num1, num2) {
  return num1, num2;
}

console.log(add(50, 2));
function age2(your_age) {
  return "you are" + your_age + "years old";
}
console.log(age2(20));
let score = 85;
if (score >= 90) {
    console.log(a)
}
else if (score >=75 ) {
  console.log(b);
}
else (score >= 20){
    console.log("read more kid")
}
let age = prompt("what is your age?:");
if (age < 18) {
  console.log("you are a minor");
} else {
  console.log("you are an adult");
}

let score = prompt("what is your score?:");
if (score >= 90) {
  console.log("a");
} else if (score >= 75) {
  console.log("b");
} else if (score >= 60) {
  console.log("c");
} else if (score >= 50) {
  console.log("your too playful");
}
for (let i = 1; i <= 5; i++) {
  console.log("this is line" + i);
}
let count = 1;
while (count <= 3) {
  console.log("count is" + count);
  count++;
}
let fruit = ["apple", "banana", "mango"];
for (let fruit of fruit) {
  console.log(fruit);
}
let colours = ["red", "blue", "green"];
console.log(colours[0]);
console.log(colours[2]);

colours.push("yellow");
console.log(colours);
colours.unshift("pink");
console.log(colours);
colours.shift("");
console.log(colours);
console.log(colours.length);
Array
dummanipulation
document.querySelector(h1).style.color - "blue";
document.getElementById;
"mybtn".addEventlisner("click", function () {
  alert("button was clicked");
});
let colors = [
  "black",
  "white",
  "darkred",
  "navy",
  "darkgreen",
  "indigo",
  "chocolate",
  "dimgray",
];

document.getElementById("colorbtn").addEventListener("click", function () {
  let randomcolor = colors[Math.floor(Math.random() * colors.length)];
  document.getElementById("title").style.color = randomcolor;
});
let backgroundcolors = ["red", "blue", "green", "purple", "orange"];

document.getElementById("colorbtn").addEventListener("click", function () {
  let randomcolor =
    backgroundcolors[Math.floor(Math.random() * backgroundcolors.length)];
  document.getElementById("title").style.backgroundColor = randomcolor;
});
let car = {
  brand: "BMW",
  speed: 0,
  drive: function () {
    this.speed += 50;
    return this.brand + "is going" + "km/h";
  },
  brake: function () {
    this.speed -= 25;
    return this.brand + "slowed down to" + this.speed + "km/h";
  },
};
console.log(car.brake());
console.log(car.drive());*/
let student = {
  name: "Juan",
  age: 20,
  subjects: ["maths", "english", "physics"],

  introduce: function () {
    return "Hi, I am " + this.name + " and I am " + this.age + " years old";
  },

  listSubjects: function () {
    console.log("My Subjects are:");
    for (let subject of this.subjects) {
      console.log(subject);
    }
  },
};

console.log(student.introduce());
student.listSubjects();
