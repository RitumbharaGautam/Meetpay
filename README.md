# MeetPay – Companion Booking Platform

MeetPay is a full-stack web application that allows users to discover, book, and manage companion services seamlessly. It provides an intuitive interface for users and an admin panel to manage companions and bookings.

## Features
- User registration and login
- Browse and search for companions by category
- Book companions for various activities
- View and manage your bookings
- Admin panel to manage companions and bookings
- Companion dashboard for managing bookings and profile
- Secure authentication for users, companions, and admins

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Other:** Cloudinary (for image uploads), JWT (authentication), Razorpay (payment)

## Project Structure
```
MeetPay/
├── admin/      # Admin dashboard (React)
├── client/     # User-facing frontend (React)
├── server/     # Backend API (Node.js/Express)
```

## Getting Started

### Prerequisites
- Node.js and npm installed
- MongoDB instance (local or cloud)

### Installation
1. **Clone the repository:**
	 ```bash
	 git clone https://github.com/RitumbharaGautam/MeetPay.git
	 cd MeetPay
	 ```
2. **Install dependencies for each part:**
	 ```bash
	 cd server && npm install
	 cd ../admin && npm install
	 cd ../client && npm install
	 ```
3. **Set up environment variables:**
	 - Create a `.env` file in the `server` folder with your MongoDB URI, JWT secret, and Cloudinary credentials.
	 - Example:
		 ```env
		 MONGODB_URI=your_mongodb_uri
		 JWT_SECRET=your_jwt_secret
		 CLOUDINARY_CLOUD_NAME=your_cloud_name
		 CLOUDINARY_API_KEY=your_api_key
		 CLOUDINARY_API_SECRET=your_api_secret
         RAZORPAY_KEY_ID=your_razorpay_key_id
         RAZORPAY_KEY_SECRET=your_razorpay_key_secret
		 ```
	 - For `admin` and `client`, set `VITE_BACKEND_URL` in a `.env` file to point to your backend server (e.g., `http://localhost:5000`).

### Running the Project
- **Start the backend:**
	```bash
	cd server
	npm run dev
	```
- **Start the admin panel:**
	```bash
	cd ../admin
	npm run dev
	```
- **Start the client app:**
	```bash
	cd ../client
	npm run dev
	```

## Usage
- Visit the client app (usually at `http://localhost:5173`) to use the platform as a user.
- Visit the admin panel (usually at `http://localhost:5174`) to manage companions and bookings.

## License
This project is licensed under the MIT License.

---
Feel free to contribute or raise issues!
