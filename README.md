# 📋 ASPEN – AI-Assisted Mission Planner

> **NASA-inspired** mission planning and scheduling for space missions. Define activities, constraints, and dependencies—let AI optimize for science return, efficiency, or risk.

[![NASA](https://img.shields.io/badge/NASA-Inspired-0B3D91?style=flat-square)](https://www.nasa.gov)
[![Full Stack](https://img.shields.io/badge/Full%20Stack-React%20%2B%20Node.js-61DAFB?style=flat-square)](https://react.dev)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Implementation](#-implementation)
- [API Reference](#-api-reference)
- [Features](#-features)
- [User Stories](#-user-stories)
- [Tech Stack](#-tech-stack)
- [License](#-license)

---

## 🌟 Overview

**ASPEN** (Activity Scheduling and Planning Environment) helps mission planners build and optimize complex space mission schedules. Define activities with time, resources, and dependencies—AI assists with conflict detection and optimization.

| Component | Description |
|-----------|-------------|
| 🖥️ **Web Dashboard** | Missions, activities timeline |
| ⚡ **REST API** | Create missions, add activities, optimize |

### 🎯 Core Capabilities

- 📋 **Activity Scheduling** – Drive, science, comm with start/duration
- 🔗 **Dependencies** – Order constraints between activities
- ⚙️ **Optimization** – Science return, efficiency, risk
- 📊 **Timeline View** – Visual mission plan

---

## 📁 Project Structure

```
aspen/
├── 📄 README.md
├── 📄 USER_STORY.md
├── 📄 package.json
├── 📂 backend/
│   ├── server.js
│   ├── routes/aspen.js
│   └── data/aspen.js        # Missions, activities, optimize
└── 📂 frontend/
    └── src/App.jsx          # Mission & activity display
```

---

## 🚀 Quick Start

### 📌 Prerequisites

- **Node.js** 18+

### 1️⃣ Install

```bash
cd aspen
npm run install:all
```

### 2️⃣ Start Backend

```bash
npm run backend
```

✅ API at **http://localhost:3008**

### 3️⃣ Start Frontend

```bash
npm run frontend
```

✅ Dashboard at **http://localhost:5180**

### 4️⃣ Use

| Action | Result |
|--------|--------|
| 📋 **View** | See missions and activity timeline |

---

## ⚙️ Implementation

### 🔧 Backend

| File | Purpose |
|------|---------|
| `data/aspen.js` | Missions, activities, add, optimize |
| `routes/aspen.js` | `GET /missions`, `GET /activities`, `POST /missions`, `POST /activities`, `POST /optimize/:id` |

### 🎨 Frontend

- **Missions** list
- **Activities** timeline with type, start, duration

---

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/aspen/missions` | List missions |
| `GET` | `/api/aspen/activities` | List activities (optional `?missionId=`) |
| `POST` | `/api/aspen/missions` | Create mission (body: `{ name }`) |
| `POST` | `/api/aspen/activities` | Add activity (body: `{ missionId, name, start, duration, type }`) |
| `POST` | `/api/aspen/optimize/:missionId` | Optimize mission plan |

---

## ✨ Features

| Feature | Status |
|---------|--------|
| Mission creation | ✅ |
| Activity scheduling | ✅ |
| Timeline view | ✅ |
| Optimization endpoint | ✅ |

---

## 📖 User Stories

See [USER_STORY.md](./USER_STORY.md) for scheduling, optimization, and dashboard requirements.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite |
| Backend | Node.js, Express |

---

## 📜 License

Educational project inspired by NASA's ASPEN. Not affiliated with NASA.
