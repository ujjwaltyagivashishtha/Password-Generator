# 🔐 Password Generator (React + Tailwind CSS)

A modern, responsive Password Generator web application built using React and Tailwind CSS.  
It helps users create strong and secure passwords with customizable options and instant clipboard copying.


## 🚀 Features

- Generate random secure passwords
- Adjustable password length (6–40 characters)
- Option to include numbers
- Option to include special characters
- Real-time password strength indicator
- One-click copy to clipboard
- Clean dark UI with high contrast
- Fully responsive design
- Monospace password display for better readability


## 🛠️ Tech Stack

- React (Hooks: useState, useEffect, useCallback, useRef)
- Tailwind CSS
- JavaScript (ES6+)


## 📂 Project Structure

src/
├── App.jsx
├── main.jsx
├── index.css
public/
package.json
README.md


## ⚙️ Installation & Setup

1. Clone the repository
git clone git clone https://github.com/ujjwaltyagivashishtha/Password-Generator.git

2. Navigate to the project directory
cd password-generator

3. Install dependencies
npm install

4. Start the development server
npm run dev

Open your browser at:
http://localhost:5173


## 🧠 How It Works

- Passwords are generated randomly based on selected options
- useCallback optimizes password generation
- useRef enables clipboard copy functionality
- Password strength is calculated based on password length
- Tailwind CSS handles all UI styling


## 📈 Password Strength Criteria

Length < 8   → Weak  
Length 8–13  → Medium  
Length ≥ 14  → Strong


## 📄 License

This project is open-source and free to use for learning and portfolio purposes.

## 🙌 Author

Ujjwal Tyagi
