import { useState } from 'react'

function SearchResult({book, onAdd}) {
    const [selectedShelf, setSelectedShelf] = useState('want-to-read')

    return (
        <div>
            <p>{book.volumeInfo.title}</p>
            <p>{book.volumeInfo.authors?.[0]}</p>
            <img src={book.volumeInfo.imageLinks?.thumbnail} />
            <select value={selectedShelf} onChange={(e) => setSelectedShelf(e.target.value)}>
                <option value="want-to-read">Want to read</option>
                <option value="currently-reading">Currently Reading</option>
                <option value="read">Read</option>
            </select>
            <button onClick={() => onAdd(book, selectedShelf)}>Add to Shelf</button>
        </div>
    )
}

export default SearchResult