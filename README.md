

---> Visual Matcher

**Visual Matcher** is a web application that helps users find visually similar products based on an uploaded image or an image URL.
It uses an AI-powered image embedding backend to compare visual features and return the most similar products from a database.



##  Features

* **Visual Search:** Upload an image or enter an image URL to find similar products.
* **Product Management:** Upload new product images to the database.
* **Product Listing:** Browse all stored products with pagination.
* **Image Embedding:** AI-powered visual similarity search (via backend).
* **Responsive UI:** Built with React + Tailwind CSS for a clean and modern design.

---

## Tech Stack

### Frontend

* React + Vite
* React Router
* Tailwind CSS
* Fetch API for backend communication

### Backend (Required)

* Node.js + Express
* MongoDB + Mongoose
* Image Embedding (e.g., CLIP / Sentence Transformers via Hugging Face / Replicate)
* REST API endpoints for `/api/upload`, `/api/products`, and `/api/search`

---

## Project Structure

```
visual-matcher-frontend/
├── src/
│   ├── api/                 # API calls to backend
│   │   └── index.js
│   ├── components/          # Reusable UI components
│   │   ├── ProductCard.jsx
│   │   ├── SearchPanel.jsx
│   │   └── UploadForm.jsx
│   ├── pages/               # Page-level components
│   │   ├── Home.jsx
│   │   ├── ProductsPage.jsx
│   │   └── SearchResultsPage.jsx
│   ├── main.jsx             # Router + entry point
│   └── index.css            # Tailwind setup
├── .env                     # Environment variables
├── package.json
├── vite.config.js
└── README.md
```

---

##  Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Anuj-Parihar/visual-matcher-frontend
cd visual-matcher-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set up Environment Variables

Create a `.env` file in the project root:

```
VITE_API_BASE=http://localhost:4000/api
```

> Adjust this URL according to your backend server location.

### 4. Run the Development Server

```bash
npm run dev
```

Vite will start the development server (usually on `http://localhost:5173`).

---

## 🔙 Backend Setup

You’ll need the **Visual Matcher backend** running locally or remotely.
The backend should provide the following endpoints:

| Endpoint        | Method | Description                        |
| --------------- | ------ | ---------------------------------- |
| `/api/upload`   | POST   | Upload product image (file or URL) |
| `/api/products` | GET    | List all products with pagination  |
| `/api/search`   | POST   | Search similar images              |

Make sure your backend is running on the same host or update `VITE_API_BASE` in `.env`.

---

##  How It Works

1. **Upload / URL Input:** User uploads an image or provides an image link.
2. **Backend Processing:** The backend extracts visual embeddings and stores them in MongoDB.
3. **Search:** When searching, embeddings are compared using cosine similarity.
4. **Results:** The frontend displays similar products sorted by similarity score.

---

##  Key Components Overview

| Component                 | Description                                                            |
| ------------------------- | ---------------------------------------------------------------------- |
| **ProductCard.jsx**       | Displays product image, name, category, and optional similarity score. |
| **SearchPanel.jsx**       | UI for searching by image upload or URL.                               |
| **UploadForm.jsx**        | Allows users to add new products to the database.                      |
| **Home.jsx**              | Main dashboard combining search and upload features.                   |
| **ProductsPage.jsx**      | Displays paginated product list from database.                         |
| **SearchResultsPage.jsx** | Shows search results after a similarity search.                        |

---

##  Testing on Mobile

To test the Vite app on your mobile device (same Wi-Fi):

1. Run the dev server:

   ```bash
   npm run dev -- --host
   ```
2. Copy the local IP shown in terminal (e.g., `192.168.x.x:5173`)
3. Open it in your mobile browser.

---

##  Brief Implementation Approach

The frontend communicates with the backend using REST APIs.
Image uploads are handled via `FormData` or JSON (for URLs).
Results are cached in `sessionStorage` for persistence across routes.
The system uses React Router for page navigation and Tailwind CSS for UI styling.
The design emphasizes simplicity, modularity, and quick experimentation for visual search workflows.

---

##  Development Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start development server         |
| `npm run build`   | Create production build          |
| `npm run preview` | Preview production build locally |

