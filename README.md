# 🧠 String Analyzer Service — Backend Wizards Stage 1 Task

Welcome to **Backend Wizards — Stage 1 Task** 🎯
This service provides a **RESTful API** that analyzes strings and stores their computed properties such as length, palindrome status, unique characters, word count, hash, and more.

---

## 🚀 Features

* Analyze and store any input string
* Compute multiple string properties:

  * Length
  * Palindrome check
  * Unique character count
  * Word count
  * SHA-256 hash
  * Character frequency map
* Retrieve a single string or all stored strings with filters
* Filter by natural language queries (e.g., *“all single word palindromic strings”*)
* Delete existing strings

---

## 🧩 API Endpoints

### 1️⃣ Create & Analyze String

**POST** `/strings`

**Request Body**

```json
{
  "value": "string to analyze"
}
```

**Success Response (201 Created)**

```json
{
  "id": "sha256_hash_value",
  "value": "string to analyze",
  "properties": {
    "length": 17,
    "is_palindrome": false,
    "unique_characters": 12,
    "word_count": 3,
    "sha256_hash": "abc123...",
    "character_frequency_map": {
      "s": 2,
      "t": 3,
      "r": 2
    }
  },
  "created_at": "2025-08-27T10:00:00Z"
}
```

**Error Responses**

* `409 Conflict` – String already exists
* `400 Bad Request` – Missing or invalid "value" field
* `422 Unprocessable Entity` – Invalid data type for "value" (must be string)

---

### 2️⃣ Get Specific String

**GET** `/strings/{string_value}`

**Success Response (200 OK)**

```json
{
  "id": "sha256_hash_value",
  "value": "requested string",
  "properties": { /* ... */ },
  "created_at": "2025-08-27T10:00:00Z"
}
```

**Error Response**

* `404 Not Found` – String does not exist

---

### 3️⃣ Get All Strings (with Filtering)

**GET** `/strings?is_palindrome=true&min_length=5&max_length=20&word_count=2&contains_character=a`

**Success Response (200 OK)**

```json
{
  "data": [ /* array of matching strings */ ],
  "count": 15,
  "filters_applied": {
    "is_palindrome": true,
    "min_length": 5,
    "max_length": 20,
    "word_count": 2,
    "contains_character": "a"
  }
}
```

**Error Response**

* `400 Bad Request` – Invalid query parameters

---

### 4️⃣ Natural Language Filtering

**GET** `/strings/filter-by-natural-language?query=all%20single%20word%20palindromic%20strings`

**Success Response (200 OK)**

```json
{
  "data": [ /* matching strings */ ],
  "count": 3,
  "interpreted_query": {
    "original": "all single word palindromic strings",
    "parsed_filters": {
      "word_count": 1,
      "is_palindrome": true
    }
  }
}
```

**Example Queries**

| Query                                            | Interpreted Filters                      |
| ------------------------------------------------ | ---------------------------------------- |
| all single word palindromic strings              | word_count=1, is_palindrome=true         |
| strings longer than 10 characters                | min_length=11                            |
| strings containing the letter z                  | contains_character=z                     |
| palindromic strings that contain the first vowel | is_palindrome=true, contains_character=a |

**Error Responses**

* `400 Bad Request` – Unable to parse query
* `422 Unprocessable Entity` – Conflicting filters

---

### 5️⃣ Delete String

**DELETE** `/strings/{string_value}`

**Success Response**

* `204 No Content` – (Empty body)

**Error Response**

* `404 Not Found` – String not found

---

## ⚙️ Installation and Setup

### 🧱 Prerequisites

Ensure you have the following installed:

* **Node.js** (v18+ recommended)
* **npm** or **yarn**
* **Git**

---

### 📦 Clone the Repository

```bash
git clone https://github.com/<your-username>/string-analyzer-service.git
cd string-analyzer-service
```

---

### 📥 Install Dependencies

```bash
npm install
```

---

### ⚙️ Environment Variables

Create a `.env` file in the project root:

```
PORT=5000
MONGO_URI=<your_mongodb_connection_string>
```

> You can use [MongoDB Atlas](https://www.mongodb.com/atlas/database) or a local MongoDB instance.

---

### ▶️ Run the Server Locally

```bash
npm start
```

or for development mode with auto-restart:

```bash
npm run dev
```

The server will start at:

```
http://localhost:5000
```

---

## 🧪 Test the API Using Postman or Curl

**Example:**

```bash
curl -X POST http://localhost:5000/strings \
-H "Content-Type: application/json" \
-d '{"value": "madam"}'
```

Expected Response:

```json
{
  "id": "e3b0c44298...",
  "value": "madam",
  "properties": {
    "length": 5,
    "is_palindrome": true,
    "unique_characters": 3,
    "word_count": 1,
    "sha256_hash": "e3b0c44298...",
    "character_frequency_map": { "m": 2, "a": 2, "d": 1 }
  },
  "created_at": "2025-10-22T10:00:00Z"
}
```

---

## 🧰 Project Structure

```
string-analyzer-service/
│
├── src/
│   ├── controllers/
│   │   └── stringController.js
│   ├── models/
│   │   └── stringModel.js
│   ├── routes/
│   │   └── stringRoutes.js
│   ├── utils/
│   │   └── analyzer.js
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
├── README.md
└── index.js
```

---

## 🧰 Dependencies

| Package  | Description                                     |
| -------- | ----------------------------------------------- |
| express  | Web framework for Node.js                       |
| mongoose | MongoDB ORM                                     |
| dotenv   | Environment variable loader                     |
| crypto   | Built-in Node.js module for SHA-256 hash        |
| nodemon  | Auto-reload during development (dev dependency) |

Install with:

```bash
npm install express mongoose dotenv
npm install --save-dev nodemon
```

---

## 📜 Example Repository

You can find the project template here:
👉 [GitHub Repository – String Analyzer Service](https://github.com/your-username/string-analyzer-service)

---

## 👨‍💻 Author

**Ekemini Ben**
Full-Stack Software Engineer | IFBC Infotech
[GitHub](https://github.com/your-username) • [LinkedIn](https://linkedin.com/in/ekemini-ben)

---

## 🪶 License

This project is licensed under the **MIT License**.
See the [LICENSE](LICENSE) file for details.
