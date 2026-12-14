
const API_URL = "https://openlibrary.org/search.json";

let books = [];

async function searchBooks() {

    const query = document.getElementById("searchInput").value.trim();
    const container = document.getElementById("bookContainer");
    const message = document.getElementById("message");

    if (query === "") {
        message.textContent = "Please enter a book name!";
        container.innerHTML = "";
        return;
    }

    container.innerHTML = "";
    message.textContent = "Loading books...";

    try {

        const response = await fetch(
            `${API_URL}?q=${encodeURIComponent(query)}&fields=title,author_name,first_publish_year,cover_i&limit=40`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch books");
        }

        const data = await response.json();

        books = data.docs || [];

        if (books.length === 0) {
            message.textContent = "No books found. Try another search!";
            return;
        }

        message.textContent = `${books.length} books found.`;

        displayBooks(books);

    } catch (error) {

        message.textContent =
            "Something went wrong. Please check your internet connection.";

        console.error(error);
    }
}

function displayBooks(bookList) {

    const container = document.getElementById("bookContainer");

    container.innerHTML = "";

    bookList.forEach(book => {

        const card = document.createElement("div");
        card.className = "book-card";

        const image = document.createElement("img");

        image.src = book.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
            : "";

        image.alt = book.title || "Book cover";

        if (!book.cover_i) {
            image.alt = "Cover not available";
            image.style.display = "none";
        }

        const title = document.createElement("h3");
        title.textContent = book.title || "Unknown title";

        const author = document.createElement("p");
        author.textContent = book.author_name
            ? "Author: " + book.author_name.join(", ")
            : "Author: Unknown";

        const year = document.createElement("div");
        year.className = "year";
        year.textContent = book.first_publish_year
            ? "First Published: " + book.first_publish_year
            : "Year: Not available";

        card.append(image, title, author, year);

        container.appendChild(card);
    });
}

function sortBooks() {

    const sortValue = document.getElementById("sortSelect").value;

    let sortedBooks = [...books];

    if (sortValue === "newest") {

        sortedBooks.sort((a, b) =>
            (b.first_publish_year || 0) -
            (a.first_publish_year || 0)
        );

    } else if (sortValue === "oldest") {

        sortedBooks.sort((a, b) =>
            (a.first_publish_year || Infinity) -
            (b.first_publish_year || Infinity)
        );
    }

    displayBooks(sortedBooks);
}
