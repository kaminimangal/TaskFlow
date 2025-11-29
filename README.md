# 🚀 TaskFlow - Agile Project Management Tool

TaskFlow is a robust, full-stack project management application inspired by Trello. It enables users to create project boards, manage task lists, and organize cards in a secure, intuitive interface.

## 🌟 Features

* **🔐 Secure Authentication:** Complete Signup/Login system using JWT (JSON Web Tokens) and BCrypt password hashing.
* **📂 Board Management:** Create, Read, and manage multiple project boards.
* **📝 List & Card System:** Nested architecture allowing unlimited lists and cards within boards.
* **🛡️ Private Data:** Boards are protected; users can only access their own data.
* **📱 Responsive UI:** Built with React.js and modern CSS for a clean, professional look.

## 🛠️ Tech Stack

**Frontend:**
* React.js (Hooks, Context API)
* React Router DOM (Dynamic Routing)
* CSS3 (Custom, Responsive Design)

**Backend:**
* Node.js & Express.js (RESTful API)
* MongoDB & Mongoose (NoSQL Database with Nested Schemas)
* JWT (Authentication Middleware)

## 🚀 Getting Started Locally

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/TaskFlow.git](https://github.com/YOUR_USERNAME/TaskFlow.git)
    cd TaskFlow
    ```

2.  **Install Dependencies**
    ```bash
    # Install server dependencies
    cd server
    npm install

    # Install client dependencies
    cd ../client
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the `server` folder:
    ```
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_secret_key
    PORT=5000
    ```

4.  **Run the App**
    * Open Terminal 1: `cd server && node index.js`
    * Open Terminal 2: `cd client && npm start`

## 🔮 Future Improvements
* Drag-and-Drop functionality using `dnd-kit`.
* User Profile Management.
* Shared Boards (Multi-user collaboration).
