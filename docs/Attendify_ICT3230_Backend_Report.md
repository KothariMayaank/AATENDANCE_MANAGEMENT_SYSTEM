# ICT 3230 Full Stack Web Development Tools
## IA3: Group-Assignment Report

### 1. Title of the Project
**Attendify: A Modern MERN-Stack Attendance Tracking System**

---

### 2. Group Details
*   **Group Number:** [Insert Group Number]
*   **Enrollment Numbers:** [Insert Enrollment Numbers]
*   **Student Names:** [Insert Student Names]

---

### 3. Project Abstract
Attendify is a comprehensive full-stack web application designed to streamline the process of tracking student attendance for educational institutions. The application allows instructors to manage student rosters, create class groups, and record daily attendance with ease. Built using the **MERN (MongoDB, Express, React, Node.js)** stack, the system ensures a high level of responsiveness and real-time data persistence. Key functionalities include a centralized dashboard for attendance statistics, detailed class-wise attendance views, and automated data seeding for testing and demonstration purposes.

---

### 4. High-Level Design

#### System Architecture (API)
The application follows a client-server architecture:
-   **Frontend (React):** Communicates with the backend via RESTful API endpoints using the `Axios` library.
-   **Backend (Express/Node.js):** Handles request routing, business logic, and database interactions.
-   **Database (MongoDB):** A NoSQL database used for storing persistent data through `Mongoose` schemas.

#### Database Architecture
The system utilizes three primary collections:
1.  **Students:** Stores student profiles (`id`, `name`, `rollNumber`, `email`, `avatar`).
2.  **ClassGroups:** Manages course information (`id`, `name`, `schedule`, `teacher`) and maintains an array of student IDs enrolled in the class.
3.  **AttendanceRecords:** Logs specific attendance events (`id`, `studentId`, `classId`, `date`, `status`).

#### Modules
-   **Context Module:** Manages global application state and API calls.
-   **API Controller Module:** Decouples route definitions from the logic that interacts with the database.
-   **Testing Module:** Comprehensive unit and integration testing for the backend using `Jest` and `MongoMemoryServer`.

---

### 5. Components/Concepts Used

| Component/Concept | Purpose in the Application |
| :--- | :--- |
| **React Context API** | Centralized state management for students, classes, and attendance data. |
| **Express Router** | Defining and managing modular RESTful API endpoints. |
| **Mongoose ODM** | Modeling application data and enforcing schema validation for MongoDB. |
| **Axios** | Handling asynchronous HTTP requests from the frontend to the backend. |
| **Playwright** | Performing End-to-End (E2E) testing to verify full-stack workflows. |
| **Tailwind CSS v4** | Modern, utility-first styling for a responsive and clean user interface. |
| **Framer Motion** | Enhancing user experience with smooth page transitions and interactive animations. |
| **Dotenv** | Secure management of environment variables like MongoDB connection strings. |

---

### 6. Screenshots and Descriptions
*[Note to User: Please run the application and capture the following screenshots to insert here]*

1.  **Dashboard View:** Showing the summary cards (Total Students, Total Classes) and the attendance charts.
2.  **Class Details Page:** Showing the list of students with the "Present/Absent" marking buttons.
3.  **Settings (Data Management):** Showing the "Seed Mock Database" button which demonstrates backend integration.
4.  **Backend Console:** Showing the "MongoDB connected successfully" and "Server is running" messages.

---

### 7. Details of Individual Contributions
*   **Member 1:** [E.g., Designed Database Schemas and implemented Backend API Controllers.]
*   **Member 2:** [E.g., Developed the Frontend Context Provider and integrated Axios API client.]
*   **Member 3:** [E.g., Built the UI components and implemented responsive design with Tailwind CSS.]
*   **Member 4:** [E.g., Configured the testing environment with Jest and Playwright E2E tests.]

---

### 8. Conclusion
The Attendify project successfully demonstrates the integration of a React-based frontend with a robust Node.js and MongoDB backend. By transitioning from mock data to a persistent database, the application now supports real-world usage scenarios for educators. The inclusion of comprehensive automated testing (Unit, Integration, and E2E) ensures that the application is reliable and maintainable. The project outcomes met all the requirements of the IA3 assignment, providing a functional, visually appealing, and technically sound full-stack solution.
