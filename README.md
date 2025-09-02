# 🏫 School Management System

A modern **Next.js + MySQL** application to manage schools. Users can **add new schools**, view a **list of schools**, and see school details with images. Styled with **Tailwind CSS** for a clean, responsive UI.

---

## 🚀 Features

- Add a new school with name, email, address, city, state, contact, and image  
- View all schools in a **grid layout** with fallback images  
- Responsive design for mobile and desktop  
- Modern UI with stacked input boxes and cards  
- Form validation with **React Hook Form**  
- MySQL database for persistent storage  


## 💻 Technologies Used

- **Frontend:** Next.js, React, Tailwind CSS  
- **Forms:** React Hook Form  
- **Backend / API:** Next.js API routes  
- **Database:** MySQL  
- **Deployment:** Vercel / Localhost  

---

## 📂 Project Structure
school-management-app/
├── components/          # Reusable components
├── pages/
│   ├── addSchool.jsx   # School addition form
│   └── showSchools.jsx # Schools display page
│   └── api/            # API routes for database operations
├── public/
│   └── schoolImages/   # Uploaded school images
├── styles/             # CSS files
└── README.md

---

## ⚡ Installation

1. **Clone the repository**
```bash
git clone https://github.com/Navadeep9252/school-management.git
cd school-management

## install dependences......
npm install

## setup mysql databases.....

CREATE DATABASE school_db;

CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email_id VARCHAR(255),
  address VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(100),
  contact VARCHAR(20),
  image VARCHAR(255)
);
## add environment variables....
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=school_db

## Run development server..

npm run dev

npm run dev
Open http://localhost:3000

📝 Usage
Add School

Navigate to /addSchool

Fill all details and upload an image

Click Submit

Show Schools

Navigate to /showSchools

View all schools in a card layout

Default image is displayed if no image is uploaded

🔗 Live Demo

Add your deployed Vercel link here

View Live App