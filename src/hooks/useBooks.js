import {useState, useEffect} from 'react'

export function useBooks() {
    // save myBooks array on load
    const [books, setBooks] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('myBooks')) || []
        } catch {
            return []
        }
    })

    useEffect(() => {
        localStorage.setItem('myBooks', JSON.stringify(books))
    }, [books])

    function addBook(book, shelf) {
        setBooks(prev => [...prev, {
            title: book.volumeInfo.title,
            author: book.volumeInfo.authors?.[0],
            coverImage: book.volumeInfo.imageLinks?.thumbnail,
            shelf,
            notes: '',
            id: crypto.randomUUID()
        }])
    }

    function moveBook(id, newShelf) {
        setBooks(prev => prev.map((book) =>
            id === book.id ? {...book, shelf: newShelf} : book
        ))
    }

    function updateNotes(id, note) {
        setBooks(prev => prev.map((book) =>
            id === book.id ? {...book, notes: note} : book
        ))
    }

    function removeBook(id) {
        setBooks(prev => prev.filter((book) => 
            book.id !== id
        ))
    }

    return {
        books,
        addBook,
        moveBook,
        updateNotes,
        removeBook
    }
}