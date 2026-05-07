# 🎬 Movie Matrix: Premium Cinematic Booking Experience

Movie Matrix is a high-performance, full-stack cinematic booking platform designed to bridge the gap between digital convenience and the luxury of the theater experience. Built using the **MERN (MongoDB, Express, React, Node.js) stack**, it features a specialized "Classic Cinematic" design system and immersive technical integrations.

---

## 🌟 Key Features

### 🎞️ Immersive Cinematic UI
*   **Design Philosophy**: A strictly dark-themed interface (`#0a0a0a`) with high-contrast "Cinema Red" and "Gourmet Gold" accents.
*   **Visual Depth**: Implementation of **Glassmorphism** and smooth **Framer Motion** transitions for a premium, high-fidelity user experience.

### 💺 Interactive 3D Seat Selection
*   **WebGL Rendering**: Powered by **Three.js**, providing a spatial 3D perspective of the theater hall instead of a flat 2D grid.
*   **Real-time Availability**: Dynamically updates seat states (Available, Selected, Occupied) with visual cues and occupancy locking.

### 🍿 Exclusive Gourmet Lounge
*   **In-App Pre-ordering**: Integrated snack and drink menu allowing users to pre-order gourmet treats during the booking flow.
*   **Standalone Ledger**: Dedicated order tracking for lounge purchases, separate from movie tickets for easier inventory management.

### 🎫 Automated Digital Ticketing
*   **QR Code Generation**: Automatically generates unique **Hall Entry Passes** (QR codes) for every successful booking.
*   **Email Automation**: Integrated with **Nodemailer** to dispatch professional HTML tickets directly to the user's inbox.

### 🛡️ Advanced Security & Auth
*   **Stateless Authentication**: Secure session management using **JSON Web Tokens (JWT)**.
*   **MFA Recovery**: OTP-based (One-Time Password) password reset system for enhanced account security.
*   **Role-Based Access**: Specialized portals for regular **Users** and **Administrators**.

---

## 🚀 Technical Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18, Vite, Three.js, Framer Motion, Tailwind CSS / Vanilla CSS |
| **Backend** | Node.js, Express.js, JWT, Nodemailer |
| **Database** | MongoDB, Mongoose ODM |
| **Utilities** | QRCode.js, Bcrypt (Salting/Hashing), Axios |

---

## 📂 Project Structure

```text
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components (Modals, Buttons, Nav)
│   │   ├── context/     # Auth and Booking state management
│   │   ├── pages/       # SeatSelection, ExclusiveLounge, AdminDashboard, etc.
│   │   └── assets/      # Premium cinematic imagery and icons
├── backend/
│   ├── models/          # Mongoose Schemas (User, Movie, Booking, Showtime)
│   ├── routes/          # RESTful API Endpoints
│   ├── middleware/      # JWT verification and Auth guards
│   ├── utils/           # Email service and QR generation
│   └── server.js        # Entry point for the Express server
```

---

## 🛠️ Installation & Setup

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/your-repo/movie-matrix.git
    cd movie-matrix
    ```

2.  **Setup Backend**:
    ```bash
    cd backend
    npm install
    ```
    Create a `.env` file in the `backend` folder:
    ```env
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_secret_key
    EMAIL_USER=your_gmail_address
    EMAIL_PASS=your_app_password
    ```

3.  **Setup Frontend**:
    ```bash
    cd ../frontend
    npm install
    ```

4.  **Run the Application**:
    *   Start Backend: `npm start` (inside backend folder)
    *   Start Frontend: `npm run dev` (inside frontend folder)

---

## 📈 Future Enhancements
*   **Live Seat Locking**: Integrating WebSockets (Socket.io) for real-time seat status across all concurrent users.
*   **AI Recommendations**: Suggesting movies and snacks based on user booking history and preferences.
*   **Native Mobile App**: Porting the experience to iOS and Android using React Native.

---

## 📄 License
This project is developed as part of the **Full Stack Development (FSD)** curriculum. All rights reserved.
