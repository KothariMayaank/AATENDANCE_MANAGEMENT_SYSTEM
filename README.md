# Attendance Management System - Full-Stack Solution

A modern, responsive full-stack web application designed for educational institutions to manage student rosters, track attendance, and visualize data.

## 🚀 Features

- **Interactive Dashboard:** Real-time statistics and attendance trends.
- **Class Management:** Create and manage class groups and student rosters.
- **Attendance Tracking:** Easily record and view daily attendance.
- **Data Visualization:** Insightful charts using Recharts.
- **Responsive UI:** Built with React 19, Tailwind CSS v4, and Framer Motion.
- **Flexible Backend:** Node.js/Express server with MongoDB (and automatic MongoMemoryServer fallback for easy demoing).

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Charts:** Recharts

### Backend
- **Runtime:** Node.js
- **Framework:** Express
- **Language:** TypeScript
- **Database:** MongoDB (via Mongoose)
- **Testing:** Jest & Supertest

## 📂 Project Structure

```text
├── backend/            # Express server source code
├── e2e-tests/          # Playwright end-to-end tests
├── src/                # Frontend React source code
├── docs/               # Project documentation and reports
└── package.json        # Frontend dependencies and scripts
```

## ⚙️ Setup & Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/your-username/attendance-management-system.git
cd attendance-management-system
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory (optional, defaults to MongoMemoryServer):
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```
Run the backend:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal in the root directory:
```bash
npm install
```
Run the frontend:
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

## 🧪 Testing

- **Backend Tests:** `cd backend && npm test`
- **E2E Tests:** `npm run test:e2e` (Ensure both frontend and backend are running)

## 📄 License

This project is licensed under the MIT License.
