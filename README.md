# ✨ KRUSH AI — Personal AI Fashion & Style Advisor

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Google Gemini](https://img.shields.io/badge/Google%20Gemini-Multimodal%20AI-8E75B2?logo=google&logoColor=white)](https://ai.google.dev/)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![Terraform](https://img.shields.io/badge/Terraform-IaC-7B42BC?logo=terraform&logoColor=white)](https://www.terraform.io/)
[![Ansible](https://img.shields.io/badge/Ansible-Automation-EE0000?logo=ansible&logoColor=white)](https://www.ansible.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

> **KRUSH AI** is an intelligent, full-stack personal styling and fashion consultation platform. Powered by Google Gemini's multimodal vision AI and SerpAPI's real-time Google Shopping intelligence, KRUSH AI evaluates user photos, detects skin tones and undertones, recommends tailored color palettes, constructs complete occasion-based outfits, and fetches real-world e-commerce products with live pricing and direct shopping links.

---

## 📑 Table of Contents

- [Features](#-features)
- [Architecture & Workflow](#-architecture--workflow)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Environment Variables](#-environment-variables)
- [Local Development Setup](#-local-development-setup)
- [Running with Docker Compose](#-running-with-docker-compose)
- [Cloud Deployment (AWS + Terraform + Ansible)](#-cloud-deployment-aws--terraform--ansible)
- [API Reference](#-api-reference)
- [License](#-license)

---

## 🌟 Features

### 📸 Multimodal Image & Color Analysis
- **Photo Upload**: Upload a selfie or full-body picture via drag-and-drop or file picker.
- **Tone & Undertone Detection**: Analyzes skin tone and undertone (`warm`, `cool`, `neutral`, `olive`, or `uncertain`) with confidence scoring.
- **Color Theory Guidance**: Recommends personalized palettes that complement your natural complexions and flags colors to avoid.

### 👔 Occasion-Driven Outfit Suggestions
- **Dynamic Context**: Tailors recommendations to specific events (Casual, Formal, Date Night, Wedding, Party, Business, etc.).
- **Itemized Outfit Architecture**: Provides granular breakdown across:
  - **Topwear** (fabrics, cuts, colors)
  - **Bottomwear** (fits, matching tones)
  - **Footwear** (style, comfort level)
  - **Accessories** (jewelry, belts, watches, bags)
- **Actionable Styling Tips**: Expert advice on layering, posture, and visual proportion.

### 🛍️ Live E-Commerce Shopping Integration
- **Real-Time Product Matching**: Integrates with SerpAPI (Google Shopping) to query real-world products corresponding to Gemini's outfit breakdown.
- **Product Cards**: Displays direct purchase links, live prices, discounts, store names, thumbnails, user ratings, and shipping estimates.

### 🔐 Robust Authentication & Security
- **Dual Sign-In**: Traditional email/password with salted bcrypt hashing and JWT tokens, alongside one-tap **Google OAuth 2.0 Single Sign-On (SSO)**.
- **Account Recovery**: Automated password reset workflow using tokenized email verification powered by Nodemailer.
- **Session Protection**: Protected React route guards (`ProtectedRoute`, `PublicRoute`) and JWT Bearer middleware on backend endpoints.

### 📜 Analysis History & Wardrobe Tracking
- All generated styling reports and matching products are persisted to MongoDB, allowing users to revisit past recommendations and track their style evolution.

---

## 🏛️ Architecture & Workflow

```text
  +------------------+         +--------------------+         +------------------------+
  |  React Frontend  |  HTTP   |    Nginx Reverse   | Proxy   | Express 5 Node Backend |
  |  (Vite + TW v4)  +-------->+   Proxy / SSL (443)+-------->+   (Multer + JWT Auth)  |
  +------------------+         +--------------------+         +-----------+------------+
                                                                          |
                    +--------------------+--------------------------------+
                    |                    |                                |
                    v                    v                                v
        +--------------------+  +------------------+          +-----------------------+
        | Google Gemini API  |  |   SerpAPI        |          |     MongoDB Atlas     |
        | (Multimodal Vision)|  | (Google Shopping)|          | (Users, Analysis Logs)|
        +--------------------+  +------------------+          +-----------------------+
```

1. **User Action**: The client uploads an image and selects an occasion.
2. **Backend Processing**: The Express API intercepts the image via Multer (in-memory buffer).
3. **AI Vision Analysis**: The image buffer and user preferences are dispatched to the Google Gemini API with a strict structured JSON schema.
4. **Product Discovery**: The generated shopping queries from Gemini are asynchronously passed to SerpAPI (Google Shopping) to retrieve real products.
5. **Persistence**: Analysis results, color suggestions, outfit breakdowns, and products are stored in MongoDB linked to the authenticated user.
6. **Client Presentation**: React renders rich interactive visual cards, color palettes, and shopping links.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Authentication**: [@react-oauth/google](https://www.npmjs.com/package/@react-oauth/google)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Toasts**: [React Hot Toast](https://react-hot-toast.com/)
- **Routing**: [React Router DOM v7](https://reactrouter.com/)

### Backend
- **Runtime**: [Node.js 20 LTS](https://nodejs.org/)
- **Framework**: [Express 5](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) via [Mongoose 9](https://mongoosejs.com/)
- **AI Engine**: Google GenAI SDK (`@google/genai`)
- **Shopping API**: [SerpAPI](https://serpapi.com/)
- **File Uploads**: [Multer](https://github.com/expressjs/multer)
- **Authentication**: JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `google-auth-library`
- **Mailing**: [Nodemailer](https://nodemailer.com/)

### DevOps & Infrastructure
- **Containerization**: Docker & Docker Compose (Multi-stage builds)
- **Web Server & Reverse Proxy**: Nginx with SSL (Let's Encrypt / Certbot) & HTTP-to-HTTPS redirect
- **Infrastructure as Code (IaC)**: Terraform (AWS EC2, VPC, Security Groups, Key Pairs)
- **Configuration Management**: Ansible (Automated Docker, Git, environment injection, and compose orchestration)
- **Automated Pipeline**: `deploy.sh` (1-click Terraform + SSH Health Check + Ansible Deployment)

---

## 📂 Project Structure

```text
KRUSH_AI/
├── ansible/                           # Ansible configuration management
│   ├── ansible.cfg                    # Ansible settings & SSH timeout configs
│   ├── deploy.yml                     # Main deployment playbook
│   ├── inventory.ini                  # EC2 target inventory (generated by Terraform)
│   └── roles/
│       ├── docker/                    # Role to install Docker & Docker Compose
│       └── app/                       # Role to clone repo, write env files & start services
│           └── files/
│               ├── backend.env.example
│               └── frontend.env.example
├── backend/                           # Node.js Express Backend
│   ├── src/
│   │   ├── config/db.js               # MongoDB connection setup
│   │   ├── controllers/               # Auth and Analysis route controllers
│   │   ├── middleware/                # JWT auth and Multer file upload middlewares
│   │   ├── models/                    # Mongoose schemas (User, Analysis)
│   │   ├── routes/                    # API route definitions
│   │   ├── services/                  # Gemini AI, SerpAPI, OAuth, Nodemailer services
│   │   └── utils/                     # Token generators & helpers
│   ├── .env.example                   # Backend environment sample
│   ├── Dockerfile                     # Backend container definition
│   ├── package.json
│   └── server.js                      # Application server entrypoint
├── frontend/                          # React + Vite Frontend
│   ├── public/                        # Static assets
│   ├── src/
│   │   ├── components/                # Reusable UI & Route guards (Protected/Public)
│   │   ├── context/                   # AuthContext state provider
│   │   ├── pages/                     # Home, Analysis, History, Login, Register, Profile, etc.
│   │   ├── services/                  # Axios API client instances
│   │   ├── App.jsx                    # Route mapping
│   │   └── main.jsx                   # React root mount
│   ├── .env.example                   # Frontend environment sample
│   ├── Dockerfile                     # Multi-stage build (Node build -> Nginx server)
│   ├── nginx.conf                     # Production Nginx reverse proxy configuration
│   └── package.json
├── terraform/                         # Terraform IaC for AWS
│   ├── main.tf                        # AWS Provider, Security Group, EC2 Instance
│   ├── outputs.tf                     # EC2 Public IP output
│   ├── variables.tf                   # Region, instance type, SSH key definitions
│   └── terraform.tfvars.example       # Terraform variable values template
├── deploy.sh                          # Automated end-to-end deployment script
├── docker-compose.yml                 # Multi-container orchestration (Backend + Frontend)
└── README.md
```

---

## 📋 Prerequisites

Before running the application, make sure you have:

- [Node.js](https://nodejs.org/) (v20.x or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [MongoDB](https://www.mongodb.com/) (Local instance or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **API Keys & Credentials**:
  - [Google Gemini API Key](https://aistudio.google.com/)
  - [Google Cloud Console](https://console.cloud.google.com/) (OAuth Client ID and Client Secret)
  - [SerpAPI API Key](https://serpapi.com/) (For Google Shopping recommendations)
  - SMTP Credentials (e.g. Gmail App Password for sending password reset emails)

---

## 🔑 Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
| :--- | :--- | :--- |
| `PORT` | Port for the backend server | `5000` |
| `NODE_ENV` | Environment mode | `development` or `production` |
| `MONGODB_URI` | MongoDB connection URI | `mongodb+srv://user:pass@cluster.mongodb.net/krush_ai` |
| `JWT_SECRET` | Secret key for signing JWT tokens | `super_secure_random_key` |
| `JWT_EXPIRES_IN`| Token expiration timeframe | `7d` |
| `GEMINI_API_KEY`| Google Gemini AI API Key | `AIzaSy...` |
| `GOOGLE_CLIENT_ID`| Google OAuth Client ID | `xxxx.apps.googleusercontent.com` |
| `GOOGLE_CLIENT_SECRET`| Google OAuth Client Secret | `GOCSPX-xxxx` |
| `SERPAPI_KEY` | SerpAPI Key for Google Shopping | `xxxx` |
| `EMAIL_HOST` | SMTP server host | `smtp.gmail.com` |
| `EMAIL_PORT` | SMTP port | `587` |
| `EMAIL_USER` | SMTP username/email | `your_email@gmail.com` |
| `EMAIL_PASS` | SMTP app password | `your_app_password` |
| `EMAIL_FROM` | Sender display name & address | `KRUSH_AI <your_email@gmail.com>` |
| `CLIENT_URL` | Allowed origin for CORS | `http://localhost:5173` |
| `FRONTEND_URL` | URL used in password reset links | `http://localhost:5173` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
| :--- | :--- | :--- |
| `VITE_API_URL` | Base endpoint for the backend API | `http://localhost:5000/api` |
| `VITE_GOOGLE_CLIENT_ID` | Client ID for Google OAuth login | `xxxx.apps.googleusercontent.com` |

---

## 🚀 Local Development Setup

### 1. Clone the Repository
```bash
git clone https://github.com/rohitsingh2814/KRUSH_AI.git
cd KRUSH_AI
```

### 2. Configure Environment Files
```bash
# Backend config
cp backend/.env.example backend/.env

# Frontend config
cp frontend/.env.example frontend/.env
```
> Open both `.env` files and add your actual API keys, database connection string, and secrets.

### 3. Setup and Run the Backend
```bash
cd backend
npm install
npm run dev
```
> The backend server will start on `http://localhost:5000`. You can test health via `http://localhost:5000/health`.

### 4. Setup and Run the Frontend
In a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
> The Vite development server will start on `http://localhost:5173`. Open this URL in your browser.

---

## 🐳 Running with Docker Compose

To test the entire containerized architecture locally:

1. Create a `backend/.env` file with production-ready or local credentials.
2. Build and start containers:
```bash
docker compose up --build
```
3. Access services:
   - **Frontend**: `http://localhost:80` (or `https://localhost:443` if SSL certificates are mounted)
   - **Backend**: `http://localhost:5000`

To stop the containers:
```bash
docker compose down
```

---

## ☁️ Cloud Deployment (AWS + Terraform + Ansible)

The project includes a production-ready DevOps automation pipeline to deploy to an **AWS EC2 instance** (`t3.small` on Ubuntu in Mumbai `ap-south-1`).

```text
               +-------------------------------------------+
               |                 deploy.sh                 |
               +---------------------+---------------------+
                                     |
             +-----------------------+-----------------------+
             |                                               |
             v                                               v
     [Step 1: Terraform]                            [Step 2: SSH Handshake]
   Provisions EC2 Instance                        Polls until port 22 is open
   Generates inventory.ini                                   |
             |                                               v
             +-------------------------------------> [Step 3: Ansible]
                                                     Installs Docker & Compose
                                                     Transfers environment files
                                                     Spins up Docker stack
```

### Automated Deployment (`deploy.sh`)

1. **Configure Terraform variables**:
   ```bash
   cp terraform/terraform.tfvars.example terraform/terraform.tfvars
   ```
   Provide your AWS region, instance type, and SSH public key path (e.g. `~/.ssh/krush-ai-key.pub`).

2. **Configure deployment environment templates**:
   ```bash
   cp ansible/roles/app/files/backend.env.example ansible/roles/app/files/backend.env
   cp ansible/roles/app/files/frontend.env.example ansible/roles/app/files/frontend.env
   ```

3. **Execute the deployment script**:
   ```bash
   bash deploy.sh
   ```
   The script handles:
   - Running `terraform apply` to provision AWS infrastructure and output public IP.
   - Waiting for SSH access to become available.
   - Executing `ansible-playbook ansible/deploy.yml` to install Docker, copy configs, and boot up the application.

---

## 📡 API Reference

### 1. Health Check
- `GET /health` — Returns status of the backend service.

### 2. Authentication (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register new user with email & password | No |
| `POST` | `/api/auth/login` | Login user and issue JWT | No |
| `POST` | `/api/auth/google` | Sign in / register via Google OAuth ID Token | No |
| `POST` | `/api/auth/forgot-password` | Send password reset email token | No |
| `POST` | `/api/auth/reset-password/:token`| Reset password using token | No |
| `GET` | `/api/auth/me` | Fetch authenticated user profile | **Yes (Bearer Token)** |

### 3. Fashion & Outfit Analysis (`/api/analysis`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/analysis/analyze` | Upload user photo (`multipart/form-data`) + `occasion` | **Yes (Bearer Token)** |
| `GET` | `/api/analysis/history` | Retrieve user's previous fashion analysis records | **Yes (Bearer Token)** |

---

## 📄 License

This project is licensed under the [ISC License](LICENSE).
Feel free to customize, contribute, and build on top of KRUSH AI!
