# MERN Stack Interview Preparation Checklist

> **How to use:** `- [ ]` = unchecked, `- [x]` = checked. Change the space to `x` to mark a topic done.

## Contents

1. [JavaScript](#1-javascript--most-important-topics)
2. [JavaScript Coding Questions](#2-javascript-coding-questions)
3. [React.js](#3-reactjs--important-interview-topics)
4. [Node.js](#4-nodejs--important-topics)
5. [Express.js](#5-expressjs--important-topics)
6. [MongoDB & Mongoose](#6-mongodb--mongoose)
7. [MERN Stack Concepts](#7-mern-stack--full-stack-concepts)

---

## 1. JavaScript – Most Important Topics

**Highest Priority:** Ye JavaScript ke core topics hain. In par conceptual questions aur coding questions dono aate hain.

### A. JavaScript Fundamentals

- [✅] Data Types (Primitive & Non-Primitive)
- [✅] Type Conversion & Type Coercion
- [✅] Operators (Logical, Comparison, Ternary)
- [✅] == vs ===
- [✅] null vs undefined
- [✅] Truthy & Falsy Values
- [✅] Template Literals
- [✅] Conditional Statements
- [✅] Loops (for, while, for...of, for...in)

### B. Functions

- [ ] Function Declaration
- [ ] Function Expression
- [ ] Arrow Functions
- [ ] Parameters vs Arguments
- [ ] Default Parameters
- [ ] Callback Functions
- [ ] Higher Order Functions
- [ ] Pure Functions
- [ ] IIFE
- [ ] First-Class Functions

### C. Arrays & Objects (Very Important)

- [ ] Array methods: map(), filter(), reduce()
- [ ] find(), findIndex()
- [ ] some(), every()
- [ ] sort(), forEach()
- [ ] includes(), slice(), splice()
- [ ] push(), pop(), shift(), unshift()
- [ ] Object Destructuring
- [ ] Array Destructuring
- [ ] Spread Operator
- [ ] Rest Operator
- [ ] Optional Chaining
- [ ] Object Methods: Object.keys(), Object.values(), Object.entries()
- [ ] Shallow Copy vs Deep Copy
- [ ] Reference vs Value

### D. Advanced JavaScript

- [ ] Scope (Global, Function, Block)
- [ ] Hoisting
- [ ] Closure
- [ ] Lexical Scope
- [ ] Execution Context
- [ ] Call Stack
- [ ] this Keyword
- [ ] call(), apply(), bind()
- [ ] Prototypes & Prototypal Inheritance
- [ ] Event Loop
- [ ] Synchronous vs Asynchronous JS
- [ ] Microtasks vs Macrotasks
- [ ] Debouncing & Throttling

### E. Asynchronous JavaScript

- [ ] Callback
- [ ] Callback Hell
- [ ] Promises
- [ ] Promise States
- [ ] .then(), .catch(), .finally()
- [ ] async / await
- [ ] try...catch
- [ ] Promise.all()
- [ ] Promise.allSettled()
- [ ] Promise.race()
- [ ] Promise.any()
- [ ] Fetch API

### F. DOM & Browser

- [ ] DOM Manipulation
- [ ] Event Listeners
- [ ] Event Bubbling & Capturing
- [ ] Event Delegation
- [ ] Local Storage vs Session Storage
- [ ] Cookies
- [ ] JSON & JSON Methods
- [ ] HTTP Requests
- [ ] CORS

---

## 2. JavaScript Coding Questions

Sirf definitions yaad karna enough nahi. In problems ko khud solve karna seekho.

### Beginner

- [ ] Reverse a string
- [ ] Check palindrome
- [ ] Find largest number
- [ ] Find smallest number
- [ ] Remove duplicates
- [ ] Count vowels

### Intermediate

- [ ] Find second largest number
- [ ] Count frequency of elements
- [ ] Find missing number
- [ ] Sort an array
- [ ] Find common elements
- [ ] Group transactions into income/expense

### Advanced

- [ ] Flatten nested array
- [ ] Implement custom map
- [ ] Implement custom filter
- [ ] Implement custom reduce
- [ ] Implement debounce

> Tumhari practice mein map, filter, reduce, some, every, find aur object/array manipulation ko especially strong hona chahiye.

---

## 3. React.js – Important Interview Topics

**Highest Priority**

### A. React Fundamentals

- [ ] What is React?
- [ ] SPA vs MPA
- [ ] Components
- [ ] JSX
- [ ] Props
- [ ] State
- [ ] Props vs State
- [ ] Conditional Rendering
- [ ] Lists & Keys
- [ ] Component Reusability
- [ ] Virtual DOM
- [ ] Reconciliation

### B. React Hooks

- [ ] useState
- [ ] useEffect
- [ ] useRef
- [ ] useMemo
- [ ] useCallback
- [ ] useContext
- [ ] Custom Hooks

### C. Advanced React

- [ ] Component Lifecycle
- [ ] Controlled vs Uncontrolled Components
- [ ] React Router
- [ ] Nested Routes
- [ ] Protected Routes
- [ ] Context API
- [ ] Redux Toolkit
- [ ] Zustand
- [ ] State Management
- [ ] Prop Drilling
- [ ] React.memo
- [ ] Lazy Loading
- [ ] Code Splitting
- [ ] Error Boundaries

### D. Practical React

- [ ] API Integration using Axios
- [ ] Loading & Error States
- [ ] Form Handling
- [ ] Form Validation
- [ ] Authentication Flow
- [ ] Login & Signup
- [ ] JWT Authentication
- [ ] File Upload
- [ ] Pagination
- [ ] Search & Filtering
- [ ] Reusable Components

---

## 4. Node.js – Important Topics

- [ ] What is Node.js?
- [ ] Node.js Architecture
- [ ] V8 Engine
- [ ] Event Loop
- [ ] Single Threaded vs Multithreading
- [ ] Blocking vs Non-Blocking
- [ ] Synchronous vs Asynchronous
- [ ] CommonJS vs ES Modules
- [ ] require vs import
- [ ] npm & npx
- [ ] package.json
- [ ] package-lock.json
- [ ] Environment Variables
- [ ] File System Module
- [ ] Path Module
- [ ] Events Module
- [ ] Streams & Buffers
- [ ] Process Module
- [ ] Error Handling

---

## 5. Express.js – Important Topics

**Very Important**

- [ ] What is Express.js?
- [ ] Creating Express Server
- [ ] Routing
- [ ] Route Parameters
- [ ] Query Parameters
- [ ] Request & Response
- [ ] Middleware
- [ ] Custom Middleware
- [ ] Error Handling Middleware
- [ ] Global Error Handler
- [ ] REST API
- [ ] HTTP Methods (GET, POST, PUT, PATCH, DELETE)
- [ ] HTTP Status Codes
- [ ] Request Body & req.params
- [ ] Authentication & Authorization
- [ ] JWT
- [ ] Cookies
- [ ] CORS
- [ ] MVC Architecture
- [ ] API Validation
- [ ] Pagination & Filtering
- [ ] Rate Limiting
- [ ] Helmet & Security

---

## 6. MongoDB & Mongoose

### MongoDB

- [ ] What is MongoDB?
- [ ] SQL vs NoSQL
- [ ] Database, Collection, Document
- [ ] CRUD Operations
- [ ] Query Operators
- [ ] Comparison Operators
- [ ] Logical Operators
- [ ] Sorting
- [ ] Projection
- [ ] Aggregation Pipeline
- [ ] Indexing
- [ ] Embedding vs Referencing
- [ ] Relationships (One-to-One, One-to-Many)

### Mongoose

- [ ] Schema & Model
- [ ] Data Types
- [ ] Required & Unique Validation
- [ ] Default Values
- [ ] Custom Validation
- [ ] find(), findOne(), findById()
- [ ] create(), save()
- [ ] findByIdAndUpdate()
- [ ] findByIdAndDelete()
- [ ] populate()
- [ ] select()
- [ ] Pre & Post Middleware
- [ ] Instance & Static Methods
- [ ] Schema Relationships

---

## 7. MERN Stack – Full Stack Concepts

Interview mein tumse complete application ka flow bhi poocha ja sakta hai.

- [ ] How frontend communicates with backend?
- [ ] Client-Server Architecture
- [ ] REST API Architecture
- [ ] Request-Response Cycle
- [ ] Authentication vs Authorization
- [ ] JWT Authentication Flow
- [ ] Access Token vs Refresh Token
- [ ] Password Hashing (bcrypt)
- [ ] Protected Routes
- [ ] Role-Based Access Control (RBAC)
- [ ] Error Handling
- [ ] File Upload using Cloudinary
- [ ] Email Sending using Nodemailer/Brevo
- [ ] Deployment (Vercel, Render)
- [ ] Environment Variables
- [ ] Git & GitHub
- [ ] API Testing using Postman
