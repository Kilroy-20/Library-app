const myLibrary = [];

class Book {
    constructor(title, author, pages, read, publishedyear) {
        if (!new.target) {
            throw Error("Please use 'new' for the constructor.");
        }
        this.title = title;
        this.author = author;
        this.id = crypto.randomUUID();
        this.pages = Number(pages);
        this.read = read;
        this.publishedyear = Number(publishedyear);
    }
}

function displayBook () {
    const container =document.querySelector('.book-card');
    container.innerHTML = '';

    for(const book of myLibrary) {
        const card = document.createElement('div')
        card.className='card';
        card.style.border = '2px solid #ccc';
        
        card.style.color = 'black';
        card.innerHTML =  `
            <h3>${book.title}</h3>
            <p><strong>Author:</strong>${book.author}</p>
            <p><strong>Number of Pages:</strong>${book.pages}
            <p><strong>Read:</strong>${book.read}
            <p><strong>Published Year:</strong>${book.publishedyear}
            <p><strong>Unique ID:</strong>${book.id}
            `;
            
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove Book';
        removeBtn.style.marginTop = '10px';
        removeBtn.addEventListener('click', () => {
            const index = myLibrary.findIndex(b => b.id === book.id);
                if(index !== -1) {
                    myLibrary.splice(index,1);
                    displayBook();
                }
            });
            const toggleBtn = document.createElement('button');
        toggleBtn.textContent = 'Toggle Read Status';
        toggleBtn.style.marginTop = '10px';
        toggleBtn.style.marginLeft = '10px';
        toggleBtn.addEventListener('click', () => {
            if (book.read === 'Read') {
                book.read = 'Not Read Yet';
            } else if (book.read === 'Not Read Yet') {
                book.read = 'Reading';
            } else {
                book.read = 'Read';
            }
            displayBook(); 
        });
            card.appendChild(toggleBtn);
            card.appendChild(removeBtn);
            container.appendChild(card);
    }
    };


function addBookToLibrary(title, author,pages,read,publishedyear) {
    const newBook = new Book(title,author, pages,read,publishedyear);
    myLibrary.push(newBook);
    displayBook();
}

const newBookBtn = document.createElement('button');
const main = document.querySelector('.content')
const bookCard = document.querySelector('.book-card');
newBookBtn.classList = 'newBookBtn';
newBookBtn.textContent = 'Add New Book';
main.insertBefore(newBookBtn, bookCard);

const dialog = document.createElement('dialog');
dialog.id = 'form-dialog';

dialog.innerHTML = `
    <form id="book-form" method="dialog">
    <h2>Add New Book</h2>
    <label>Title:</label>
    <input type="text" placeholder="Title" name="title" required />
    <label>Author:</label>
    <input type="text" placeholder="Author" name="author" required />
    <label>Number of Pages:</label>
    <input type="number" placeholder="Pages" name="pages" required />
    <label>Read Status:</label>
    <select name="read">
    <option value="Read">Read</option>
    <option value="Not-Read-Yet">Not Read Yet</option>
    <option value="Reading">Reading</option>
    </select>
    <label>Year of Publication:</label>
    <input type="number" placeholder="Published Year" name="year" required />
    <menu>
    <button type="submit" id="form-submit">Add Book</button>
    <button type="button" id="close-dialog">Close</button>
    </menu>
    </form>`;
main.insertBefore(dialog, bookCard);


newBookBtn.addEventListener('click', ()=> {
    const dialog = document.querySelector('#form-dialog')
    dialog.showModal();
});

const form = document.querySelector('#book-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = form.title.value;
    const author = form.author.value;
    const pages = form.pages.value;
    const read = form.read.value;
    const year = form.year.value;
    

    addBookToLibrary(title, author,pages,read,year);
    form.reset();
    dialog.close();
});

document.querySelector('#close-dialog').addEventListener('click', () =>{
    dialog.close();
});


