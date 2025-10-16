# 🏕️ Wanderlust – Travel Destination Explorer  

**Wanderlust** is a full-stack web application that allows users to explore, share, and review travel destinations from around the world.  
Built using **Node.js, Express, MongoDB, and EJS**, this project provides an intuitive experience for travel lovers who want to discover and share new adventures.  

---

## ✨ Features  

- 🗺️ **Browse Destinations:** View travel listings with images, descriptions, and prices.  
- 🧭 **Add New Places:** Authenticated users can create and manage their own listings.  
- 💬 **Reviews & Ratings:** Share your experience and feedback about each place.  
- 🔐 **User Authentication:** Secure signup/login using **Passport.js**.  
- 🖼️ **Image Uploads:** Handled using **Multer** (Cloudinary-ready).  
- ⚙️ **Data Validation & Error Handling:** Prevents invalid or missing data entries.  
- 📱 **Responsive Design:** Optimized for both desktop and mobile devices.  

---

## 🛠️ Tech Stack  

| Category | Technologies |
|-----------|---------------|
| **Frontend** | EJS, HTML, CSS, Bootstrap |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB with Mongoose |
| **Authentication** | Passport.js |
| **File Uploads** | Multer |
| **Templating Engine** | EJS |

---

## 🚀 Installation & Setup  

Follow these steps to run the app locally:  


# 1. Clone the repository
git clone https://github.com/<your-username>/wanderlust.git

# 2. Navigate into the project folder
cd wanderlust

# 3. Install dependencies
npm install

# 4. Start the server
npm start
Then open your browser and go to 👉 http://localhost:3000

⚙️ Environment Variables
Create a .env file in the root folder and add the following variables:

env
Copy code
DATABASE_URL = your_mongodb_connection_string
SECRET = your_session_secret
(If you’re using Cloudinary for image uploads, also add your Cloudinary credentials here.)

📂 Folder Structure
java
Copy code
wanderlust/
│
├── models/
│   ├── listing.js
│   └── review.js
│
├── routes/
│   ├── listings.js
│   └── reviews.js
│
├── views/
│   ├── listings/
│   ├── reviews/
│   ├── users/
│   └── partials/
│
├── public/
│   ├── css/
│   ├── js/
│   └── images/
│
├── app.js
├── package.json
└── README.md



🌍 About the Project
Wanderlust was created to make travel discovery fun and easy.
Users can browse through beautiful destinations, add their own listings, and interact with a global travel community.



🤝 Contributing
Contributions are welcome!
If you’d like to improve this project:

Fork the repo

Create a new branch (git checkout -b feature-name)

Commit your changes

Push to your fork

Create a Pull Request

📸 Preview

🧑‍💻 Author
Developed by: Rohit raj
📧 Email: incredible.rohitraj@gmail.com
🌐 GitHub: https://github.com/byte-49

📝 License
This project is licensed under the MIT License – feel free to use and modify it.

“Not all those who wander are lost.” – J.R.R. Tolkien








You said:
