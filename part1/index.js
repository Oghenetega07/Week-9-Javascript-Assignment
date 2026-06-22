// 1. ARROW FUNCTIONS
const square = (n) => n * n
const greet = (name) => "Hello, " + name + "!"
const multiply = (a, b) => a * b
const getFullName = (firstName, lastName) => `${firstName} ${lastName}`

console.log("--- 1. Arrow Functions ---")
console.log(square(5))
console.log(greet("Blessing"))
console.log(multiply(4, 6))
console.log(getFullName("Asarhasa", "Blessing"))

// 2. DESTRUCTURING
const student = { name: "Amaka", age: 22, course: "Frontend Development", city: "Abuja" }
const scores = [88, 72, 95, 60, 45]

console.log("\n--- 2. Destructuring ---")
const { name, course } = student
const { age: studentAge } = student
const [firstScore, secondScore] = scores

console.log(name)
console.log(course)
console.log(studentAge)
console.log(firstScore)
console.log(secondScore)

// 3. SPREAD OPERATOR
const frontend = ["HTML", "CSS", "JavaScript"]
const backend = ["Node.js", "Express", "MongoDB"]
const userProfile = { username: "coder_ade", email: "ade@example.com" }

console.log("\n--- 3. Spread Operator ---")
const fullStack = [...frontend, ...backend]
const updatedProfile = { ...userProfile, email: "newemail@example.com" }

console.log(fullStack)
console.log(userProfile)
console.log(updatedProfile)

// 4. TEMPLATE LITERALS
console.log("\n--- 4. Template Literals ---")
const tname = "Fatima"
const tage = 24
const intro = `My name is ${tname} and I am ${tage} years old.`
console.log(intro)

const width = 8
const height = 5
const area = `The area of the rectangle is ${width * height}`
console.log(area)

// 5. ARRAY METHODS
const products = [
  { name: "Laptop",  price: 450000, inStock: true  },
  { name: "Mouse",   price: 8000,   inStock: true  },
  { name: "Monitor", price: 120000, inStock: false },
  { name: "Keyboard",price: 15000,  inStock: true  }
]

console.log("\n--- 5. Array Methods ---")
const productNames = products.map(p => p.name)
console.log(productNames)

const inStockProducts = products.filter(p => p.inStock)
console.log(inStockProducts)

const inStockNamesUpper = products
  .filter(p => p.inStock)
  .map(p => p.name.toUpperCase())
console.log(inStockNamesUpper)

// 6. TERNARY & LOGICAL &&
console.log("\n--- 6. Ternary & && ---")
const role = "editor"
const access = role === "admin" ? "Full Access"
             : role === "editor" ? "Edit Access"
             : role === "viewer" ? "Read Only"
             : "No Access"
console.log(access)

const cartItems = 0
const cartResult = cartItems && "View Cart"
console.log(cartResult)

const fixedCartResult = cartItems > 0 && "View Cart"
console.log(fixedCartResult)

const cartItems2 = 3
const fixedCartResult2 = cartItems2 > 0 && "View Cart"
console.log(fixedCartResult2)

// 7. ES MODULES
import formatCurrency, { add, capitalize, APP_VERSION } from './utils.js'

console.log("--- 7. ES Modules ---")
console.log("App version:", APP_VERSION)
console.log("5 + 3 =", add(5, 3))
console.log(capitalize("hello world"))
console.log(formatCurrency(45000))

