function renderBooks(){
let list = books.slice()
if(currentFilter !== 'All') list = list.filter(b=>b.category === currentFilter)


sortBooks()


booksGrid.innerHTML = ''
if(list.length === 0){
booksGrid.innerHTML = '<p class="muted">No books to show.</p>'
return
}


list.forEach(book => {
const card = document.createElement('div')
card.className = 'book-card'


const img = document.createElement('img')
img.src = book.imageUrl
img.alt = book.title


const h3 = document.createElement('h3')
h3.textContent = book.title


const author = document.createElement('p')
author.className = 'meta'
author.textContent = `By ${book.author}`


const cat = document.createElement('p')
cat.textContent = book.category


const actions = document.createElement('div')
actions.className = 'card-actions'


const del = document.createElement('button')
del.className = 'delete-btn'
del.textContent = 'Delete'
del.addEventListener('click', ()=>{
if(confirm(`Delete "${book.title}"?`)) deleteBook(book.id)
})


actions.appendChild(del)
card.appendChild(img)
card.appendChild(h3)
card.appendChild(author)
card.appendChild(cat)
card.appendChild(actions)


booksGrid.appendChild(card)
})
}

 
function saveBooks(){
try{ localStorage.setItem('dombooks', JSON.stringify(books)) }catch(e){console.warn('localStorage full or not available')}
}


function loadBooks(){
try{
const raw = localStorage.getItem('dombooks')
return raw ? JSON.parse(raw) : []
}catch(e){return []}
}


renderBooks() 