# HaroonStore - React Redux E-Commerce

A modern, multi-page frontend e-commerce application built to demonstrate advanced global state management and routing in React.

🔗 **Live Demo:** [https://react-redux-ecommerce-snowy.vercel.app/](https://react-redux-ecommerce-snowy.vercel.app/)

## 🛠️ Tech Stack
* **Frontend Framework:** React.js (Vite)
* **Routing:** React Router DOM
* **State Management:**
  * **Redux Toolkit:** Used for Cart state and asynchronous API data fetching (`createAsyncThunk`).
  * **Context API:** Used for user authentication flow.
* **Styling:** Custom CSS (Modern Glassmorphism & Premium Dark Theme)
* **Deployment:** Vercel

## ✨ Key Features
* **Authentication Flow:** Login and logout states managed globally via Context API, restricting access to premium features for guests.
* **Dynamic Data Fetching:** Real-time product fetching from the FakeStore API using Redux Thunks, complete with loading states.
* **Cart Functionality:** Add and remove items with a dynamic cart modal managed entirely by Redux slices.
* **Multi-Page Navigation:** Seamless client-side routing between Shop, About, and Contact pages.
* **Responsive UI:** Clean interface with hover animations, rounded cards, and a sticky glassmorphism navbar.

## 🚀 Local Setup Instructions

1. Clone the repository:
   ```bash
   git clone [https://github.com/Haroonkhan4063/react-redux-ecommerce.git](https://github.com/Haroonkhan4063/react-redux-ecommerce.git)
Navigate to the project directory:

Bash
cd react-redux-ecommerce

Install the dependencies:
Bash
npm install

Start the development server:
Bash
npm run dev

👨‍💻 Created By
Muhammad Haroon Khan
