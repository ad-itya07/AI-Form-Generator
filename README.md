# 🤖 AI-Powered Form Generator

A full-stack web application that generates dynamic forms from natural language prompts using the Google Gemini API. Users can create, share, and track submissions for forms, including built-in support for image and file uploads via Cloudinary.

## ✨ Features

* **User Authentication:** Secure sign-up and login using JWT (JSON Web Tokens).
* **AI Form Generation:** Describe a form in plain English (e.g., "A contact form with name, email, and message") and the Google Gemini API generates the JSON schema.
* **Dynamic Form Rendering:** Public, shareable links (`/form/[publicId]`) dynamically render the correct form fields based on the generated schema.
* **Submission Tracking:** All form submissions are saved to the database. Users can view all submissions for their forms in a dynamically-generated table.
* **File Uploads:** Seamlessly supports `file` and `image` uploads, which are hosted on Cloudinary and their URLs are stored in the database.

## 🛠️ Tech Stack

* **Frontend:** Next.js 15 (App Router), React, TypeScript
* **UI:** Tailwind CSS, `shadcn/ui`
* **Form Management:** `react-hook-form`, `zod`
* **Backend:** Express, Node.js, TypeScript
* **Database:** MongoDB (with Mongoose)
* **Authentication:** `jsonwebtoken`, `bcryptjs`
* **AI:** Google Gemini API
* **File Storage:** Cloudinary, `multer`

---

## 🚀 Getting Started

This project is a monorepo containing two packages: `/client` and `/server`. You will need to run both simultaneously.

### Prerequisites

* Node.js (v18 or later)
* A **MongoDB Atlas** account (a free cluster is sufficient)
* A **Google AI Studio API Key** (for Gemini)
* A **Cloudinary** account (for file uploads)

### 1. Backend Setup (`/server`)

First, set up the Express backend.

```bash
# 1. Navigate to the server directory
cd server

# 2. Install dependencies
npm install

# 3. Create an environment file
touch .env
```

- Now, add the following credentials to your `/server/.env` file.

```.env
# /server/.env

# MongoDB Connection String (from MongoDB Atlas)
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/ai-form-db

# JWT Secret (use a long, random string)
JWT_SECRET=YOUR_SUPER_SECRET_KEY_GOES_HERE

# Google Gemini API Key (from Google AI Studio)
GEMINI_API_KEY=YOUR_GEMINI_API_KEY

# Cloudinary Credentials (from your Cloudinary Dashboard)
CLOUDINARY_CLOUD_NAME=YOUR_CLOUD_NAME
CLOUDINARY_API_KEY=YOUR_API_KEY
CLOUDINARY_API_SECRET=YOUR_API_SECRET

# Port for the server to run on
PORT=5001

# The URL of your Next.js client
CLIENT_URL=http://localhost:3000
```

### 2. Frontend Setup (`/client`)

Next, set up the Next.js frontend in a separate terminal.

```bash
# 1. Navigate to the client directory
cd client

# 2. Install dependencies
npm install

# 3. Initialize shadcn/ui (if not already done)
npx shadcn-ui@latest init
# (Accept the defaults)

# 4. Create an environment file
touch .env.local
```

Now, add the following variable to your `/client/.env.local` file.

```code
# /client/.env.local

# This tells the Next.js app where to find your backend API
NEXT_PUBLIC_API_URL=http://localhost:5001/api
```

### 3. Running the Application

You must have both servers running.

- In Terminal 1: 

```bash
cd server
npm run dev
```

*(Your backend should now be running on `http://localhost:5001`)*

- In Terminal 2:

```bash
cd client
npm run dev
```

*(Your frontend should now be running on `http://localhost:3000`)*

Open `http://localhost:3000` in your browser. You will be redirected to the login page. Create an account and start building!

<hr>

---

## 💡 Example Usage (Prompt → Form)

Here is an example of how a simple prompt is turned into a functional form.

**Example Prompt:**
> "I need a simple job application form. Ask for the applicant's full name, their email, a text area for their cover letter, and let them upload a PDF of their resume."

**Generated `jsonSchema` (by Gemini):**
```json
[
  { 
    "name": "full_name", 
    "label": "Full Name", 
    "type": "text" 
  },
  { 
    "name": "email_address", 
    "label": "Email Address", 
    "type": "email" 
  },
  { 
    "name": "cover_letter", 
    "label": "Cover Letter", 
    "type": "textarea" 
  },
  { 
    "name": "resume_upload", 
    "label": "Upload Resume (PDF)", 
    "type": "file",
    "fileType": "any"
  }
]
```

**Result:**
This schema is used to dynamically render a public form with four fields: a text input, an email input, a text area, and a file uploader that accepts any file type.

---

## 🔮 Limitations & Future Improvements

This app is a robust proof-of-concept. Here are some limitations and potential next steps:

### Limitations

* **Limited Field Types:** The AI is currently instructed to use only `text`, `email`, `number`, `textarea`, and `file`. It does not support `select` (dropdowns), `checkboxes`, or `radio` buttons.
* **No Validation Rules:** The AI does not generate validation rules (e.g., "this field is required," "must be a valid phone number"). All validation is basic.
* **Simple Submission Viewing:** The submissions table is functional but basic. It doesn't support searching, sorting, or exporting to CSV.
* **No Form Editing:** Once a form is generated, it cannot be edited. You must generate a new one.

### Future Improvements

* **More Field Types:** The AI prompt could be enhanced to support `select`, `checkbox`, and `radio` fields, including their `options`.
* **Validation Generation:** The AI could be prompted to add a `validation` object to the schema (e.g., `{ "required": true, "minLength": 5 }`), which the frontend could then use with `react-hook-form`.
* **Form Editing:** Implement a drag-and-drop interface (like `react-beautiful-dnd`) to allow users to edit, reorder, and delete fields from a generated form.
* **Export Submissions:** Add a button to the submissions page to export the data as a CSV file.
* **Better AI Models:** Integrate other models (like Groq for speed or more advanced Gemini versions) for comparison.