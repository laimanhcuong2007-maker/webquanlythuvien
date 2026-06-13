let books = [];

function updateDisplay(list) {
    const listElement = document.getElementById('bookList');
    listElement.innerHTML = '';
    list.forEach(book => {
        let li = document.createElement('li');
        li.textContent = book;
        listElement.appendChild(li);
    });
    document.getElementById('totalBooks').textContent = list.length;
}

function addBook() {
    const input = document.getElementById('bookInput');
    if (input.value) {
        books.push(input.value);
        updateDisplay(books);
        input.value = '';
    }
}

function searchBook() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = books.filter(book => book.toLowerCase().includes(query));
    updateDisplay(filtered);
}

function displayAll() {
    updateDisplay(books);
}