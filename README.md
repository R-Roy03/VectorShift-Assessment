# VectorShift Pipeline Builder 🚀

[![Watch the Demo](https://img.shields.io/badge/🎬_Watch_the_Video_Demo-Blue?style=for-the-badge&logo=google-drive&logoColor=white)](https://drive.google.com/file/d/1yJgh1VT6C_Ijv7WjBp9bejMVLoiU1GQ0/view?usp=sharing)

A modern, interactive pipeline builder built for the VectorShift Technical Assessment. This full-stack application allows users to visually construct Directed Acyclic Graphs (DAGs) representing data workflows, complete with dynamic variable parsing, premium glassmorphic UI, and real-time backend validation.

## ✨ Key Features

* **🧩 Scalable Node Architecture:** Built with a DRY `BaseNode` abstraction. Adding new node types requires < 20 lines of code, standardizing handles, styles, and data flow. Includes 9 pre-built nodes (Input, LLM, Text, Output, Math, API, Conditional, Merge, Note).
* **🎨 Premium Glassmorphic UI:** Features a custom CSS-variable design system supporting both Light and Dark themes. Includes a contextual GPU-accelerated custom cursor, smooth hover states, and dynamic canvas styling.
* **⚡ Dynamic Text Variables:** The Text Node features real-time Regex parsing to automatically generate input handles whenever a variable is typed (e.g., `{{ variable_name }}`), along with auto-resizing text areas.
* **✅ Backend DAG Validation:** The pipeline connects to a FastAPI backend that uses **Kahn's Algorithm (BFS)** to perform topological sorting. It instantly validates whether the user's pipeline forms a valid Directed Acyclic Graph, returning the node count, edge count, and DAG status via an animated result panel.
* **📦 State Management:** Uses Zustand for lightweight, boilerplate-free state management across the ReactFlow canvas.

## 🛠️ Tech Stack

* **Frontend:** React 18, ReactFlow, Zustand, custom CSS variables.
* **Backend:** Python, FastAPI, Uvicorn.
* **Algorithms:** Kahn's Algorithm (Topological Sort / DAG Validation).

## 🚀 Getting Started

To run this application locally, you will need to start both the frontend development server and the backend API.

### 1. Start the Backend
```bash
cd backend
pip install fastapi uvicorn pydantic
uvicorn main:app --reload --port 8000
```
*The backend will run at `http://localhost:8000`*

### 2. Start the Frontend
Open a new terminal window:
```bash
cd frontend
npm install
npm start
```
*The frontend will run at `http://localhost:3000`*

## 🎬 How it Works
1. Drag and drop nodes from the top toolbar onto the canvas.
2. Connect output handles (green) to input handles (purple).
3. Type `{{ custom_variable }}` in the Text node to see dynamic handles appear.
4. Click **Submit Pipeline** to send the graph to the backend for DAG validation.
