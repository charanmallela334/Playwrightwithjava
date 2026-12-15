let contact={
    name: "charann",
    phone: 23456789
};
console.log("contact:" + contact.name)
console.log("contact:" + contact.phone)

const user={
    name: "charann",
    email: "charannaidu@gmail.com",
    isActive: true
}
console.log(user.name)
console.log(user.email)
console.log(user.isActive)
user.name= "charano"
console.log(user.name)


interface User {
  name: string;
  email: string;
  id: number;
  isActive: boolean;
}

const testuser: User = {
  name: "charanno",
  email: "charannaidu87@gmail.com",
  id: 34,
  isActive: true
};

console.log(testuser.name);
console.log(testuser.isActive);


const products: string[] = ["Backpack", "Bike Light", "Bolt T-Shirt"];

for (const item of products) {
  if (item === "Bike Light") {
    console.log("Found it! Clicking: " + item);
  }
}

const packets: string[] = ["Backpack", "Bike Light", "Bolt T-Shirt"];

for (const item of packets) {
  console.log("Checking packet: " + item);
}


for (let i = 1; i <= 90; ++i) {
  console.log("Step number: " + i);
}

for (let i=1; i<=10; i++){
    console.log("Test case" +i)

}

for (let i=1; i<=10; i++){

    if(i%2==0)
    console.log("numbers" +i)

}


const results: string[] = ["PASS", "FAIL", "PASS", "PASS", "FAIL", "FAIL"];

let failcount =0;
for (const result of results) {
  if (result === "FAIL") {
    failcount++;
  }
}
console.log("number of fail results: " +failcount)



//Task 3: Looping Over a List (for...of)
//Create an array:

//TypeScript
const browsers: string[] = ["Chromium", "Firefox", "WebKit"];

for (const browser of browsers) {
  console.log("Checking browser: " + browser);
}


const loginTests = [
  { user: "standard_user", pass: "secret_sauce", active: true },
  { user: "locked_out_user", pass: "secret_sauce", active: false },
  { user: "problem_user", pass: "secret_sauce", active: true }
];

for (const test of loginTests) {
  if (test.active === false) {
    console.log("Logging in as: " + test.user);
  }
}


const charan=[
    { name: "charann", email: "charannaidu@gmail.com", isActive: true },
    { name: "charano", email: "charano@gmail.com", isActive: false },
    { name: "naidu", email: "bdaisbiasb@gmail.com", isActive: true }
];
for (const test of charan){
    if(test.isActive === true){
        console.log("Logging in as: " + test.name);
    }
}


// const statusCodes: number[] = [200, 200, 500, 200, 404];

// for (const code of statusCodes) {
//     if(code === 500)
//   console.log("Checking status code: " + code);
// }

const statusCodes: number[] = [200, 200, 500, 200, 404];

for (const code of statusCodes) {
  console.log("Checking status: " + code);

  if (code === 500) {
    console.log("Critical Server Error! Stopping test.");
    break; // Exits the loop immediately!
  }
}


const cartPrices: number[] = [29.99, 9.99, 15.99];
let total =0;
for (const price of cartPrices) {
  total += price;
}
console.log("Total cart value: $" + total.toFixed(2));