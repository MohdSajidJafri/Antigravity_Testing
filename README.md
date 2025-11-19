# ZenTask 🧘‍♂️

ZenTask is a modern, full-stack productivity application designed to help you stay focused and organized. It combines a powerful task manager with a Pomodoro-style focus timer and an ambient sound player, all wrapped in a beautiful, dark-themed glassmorphism UI.

![ZenTask Screenshot](https://via.placeholder.com/800x450.png?text=ZenTask+UI+Preview)
*(Note: Replace with actual screenshot)*

## ✨ Features

### 📝 Task Management
- **Create, Read, Update, Delete (CRUD)** tasks effortlessly.
- **Task Priority**: Categorize tasks as High, Medium, or Low priority with visual indicators.
- **Task Categories**: Organize tasks by category (Work, Personal, Urgent, Learning, etc.).
- **Confetti Celebration**: Get rewarded with a confetti pop when you complete a task! 🎉

### ⏱️ Focus Timer
- **Pomodoro Style**: Built-in focus timer with customizable work and break intervals.
- **Customizable Settings**: Adjust focus and break durations to suit your workflow.
- **Visual Progress**: Beautiful circular progress indicator.
- **Persistent Settings**: Your timer preferences are saved automatically.

### 🎵 Ambient Sounds
- **Focus Sounds**: Block out distractions with high-quality ambient tracks.
- **Selection**: Choose from Rain 🌧️, Forest 🌲, or Cafe ☕ environments.
- **Volume Control**: Adjust the ambiance to your perfect level.

### 📊 Daily Progress
- **Track Your Day**: Visual widget showing your daily task completion percentage.
- **Stay Motivated**: Watch your progress bar fill up as you check off items.

### 🎨 Customization & UI
- **Glassmorphism Design**: Sleek, modern, semi-transparent UI elements.
- **Dynamic Backgrounds**: Animated background orbs and gradient themes.
- **Theme Picker**: Switch between different accent color themes (Purple, Blue, Green, Orange).
- **Dynamic Quotes**: Get inspired with a new motivational quote every time you load the app.

## 🛠️ Tech Stack

### Frontend (`/client`)
- **React**: UI Library
- **TypeScript**: Type safety
- **Vite**: Build tool
- **Tailwind CSS**: Styling
- **Framer Motion**: Animations
- **Lucide React**: Icons
- **Axios**: API requests
- **Canvas Confetti**: Celebratory effects

### Backend (`/server`)
- **Node.js & Express**: Server framework
- **TypeScript**: Type safety
- **Better-SQLite3**: Fast, serverless SQL database
- **Cors**: Cross-Origin Resource Sharing

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/MohdSajidJafri/Antigravity_Testing.git
    cd Antigravity_Testing
    ```

2.  **Install Dependencies**

    *Server:*
    ```bash
    cd server
    npm install
    ```

    *Client:*
    ```bash
    cd ../client
    npm install
    ```

### Running the App

1.  **Start the Backend Server**
    ```bash
    cd server
    npm run dev
    ```
    The server will start on `http://localhost:3001`.

2.  **Start the Frontend Client**
    Open a new terminal:
    ```bash
    cd client
    npm run dev
    ```
    The client will start on `http://localhost:5173`.

3.  **Open in Browser**
    Visit `http://localhost:5173` to use ZenTask!

## 📂 Project Structure

```
d:/Proj
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── App.tsx         # Main application component
│   │   └── index.css       # Global styles & Tailwind imports
│   └── ...
├── server/                 # Express Backend
│   ├── src/
│   │   ├── database.ts     # SQLite database setup
│   │   └── server.ts       # API routes and server configuration
│   └── ...
└── README.md               # Project documentation
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
