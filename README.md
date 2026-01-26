# Full Stack Experiments – Experiment No. 1  
## State Management using React Context API and Redux Toolkit

This repository contains **Experiment No. 1** from the *Full Stack Development Lab* syllabus.  
The experiment demonstrates how to implement **state management workflows** in a React application using **Context API** for authentication and **Redux Toolkit** for product and cart management.

---

## 🔗 GitHub Repository
https://github.com/PiyangshuBanik/Full-Stack-Experiments

---

## 🧪 Experiment Title
**Develop state management workflows using Context API and Redux Toolkit for authentication and product modules**

---

## 🎯 Objectives
- To understand the concept of global state management in React.
- To implement authentication using React Context API.
- To manage product data using Redux Toolkit.
- To integrate Context API and Redux Toolkit in a single application.
- To implement role-based access control in a React application.

---

## 🛠️ Technologies Used
- React.js  
- React Context API  
- Redux Toolkit  
- JavaScript (ES6)  
- HTML  
- CSS  

---

## 📌 Experiment Description

### (a) Authentication using Context API
- Created an `AuthContext` using React Context API.
- Stored authentication-related state such as:
  - `isLoggedIn`
  - `userName`
  - `role`
- Implemented login and logout functionality using a basic login form.
- Authentication state is accessible across the application.

---

### (b) Product Management using Redux Toolkit
- Created a `productsSlice` using Redux Toolkit.
- Implemented actions to:
  - Add products
  - Update products
  - Remove products
- Connected Redux store to React components.
- Product list updates dynamically on action dispatch.

---

### (c) Combined Application using Context API and Redux Toolkit
- Context API is used to manage:
  - Authentication state
  - User roles and access permissions
- Redux Toolkit is used to manage:
  - Product catalog
  - Cart state
- UI changes dynamically based on the user role:
  - Admin users can add, update, and delete products.
  - Normal users can only view products.

---

## 📂 Project Structure
src/
├── context/
│ └── AuthContext.js
├── redux/
│ ├── store.js
│ └── productsSlice.js
├── components/
│ ├── Login.js
│ ├── ProductList.js
│ └── AddProduct.js
├── App.js
└── index.js



---

## ▶️ How to Run the Project
1. Clone the repository:
   ```bash
   git clone https://github.com/PiyangshuBanik/Full-Stack-Experiments.git

2. Navigate to the project directory:
    cd Full-Stack-Experiments

3. Install dependencies:
    npm install

4. Start the development server:
    npm start



## Outcome:
- Successfully implemented authentication using React Context API.
- Successfully managed application state using Redux Toolkit.
- Demonstrated role-based access control.
- Understood real-world React state management patterns.

👨‍💻 Author

Piyangshu Banik
