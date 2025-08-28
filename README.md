
# 📚 Book Finder

A **responsive React.js web application** that allows users to search for books using the **Open Library API**. Users can search by **title**, view book covers, authors, and publication years. The app is mobile-friendly and works across all screen sizes.

---

## 🚀 Features

* Search books by title using Open Library API.
* Display book **cover image**, **title**, **author**, and **year**.
* Responsive grid layout for desktop, tablet, and mobile.
* Clean and interactive UI with hover effects on book cards.
* Loading indicator while fetching data.

---

## 🛠️ Technologies Used

* **React.js** – Frontend library for building UI.
* **CSS3** – Responsive styling.
* **JavaScript (ES6+)** – Logic and API calls.
* **Open Library API** – Free book database API.

---

## 📂 Project Structure

```
book-finder/
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

---

## 💻 Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/yourusername/book-finder.git
```

2. Navigate to the project folder:

```bash
cd book-finder
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm start
```

5. Open your browser and go to:

```
http://localhost:3000
```

---

## 🖼️ Screenshots

**Desktop View**

![Desktop View](./screenshots/desktop.png)

**Mobile View**

![Mobile View](./screenshots/mobile.png)

---

## ⚡ How It Works

1. User enters a book title in the search bar.
2. On submit, the app fetches data from the **Open Library API**.
3. The app processes the JSON response and displays the top 12 books.
4. Each book card shows:

   * Cover image (or placeholder if unavailable)
   * Title
   * Author(s)
   * Publication year

---

## 🌐 Open Library API

* **Endpoint:** `https://openlibrary.org/search.json?title={bookTitle}`
* Returns detailed information about books, including:

  * `title`
  * `author_name`
  * `first_publish_year`
  * `cover_i` (cover image ID)
* Cover image URL format:

```
https://covers.openlibrary.org/b/id/{cover_id}-M.jpg
```

---

## 🔧 Future Enhancements

* Add search by **author** or **ISBN**.
* Add **pagination** for more results.
* Add **dark mode toggle**.
* Show **book details page** with description and publisher info.

---

## 📄 License

This project is **MIT licensed**.

---
