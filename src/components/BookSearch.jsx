import { useState } from 'react'
import { useGoogleBooks } from '../hooks/useGoogleBooks'
import { useBooks } from '../hooks/useBooks'
import SearchResult from './SearchResult'

function BookSearch() {
    const { results, loading, error, searchBooks } = useGoogleBooks()
    const { addBook, books} = useBooks()
    const [input, setInput] = useState('')

    return (
        <div id="search_container">
            <input value={input} onChange={(e) => setInput(e.target.value)}></input>
            <button onClick={() => searchBooks(input)}>Search</button>
            {loading && <div id="loading_container">Loading...</div>}
            {error && <div id="error_container">Error!</div>}
            {results && results.map((book) => 
                <SearchResult key={book.id} book={book} onAdd={addBook} />
            )}
        </div>
    )
}

export default BookSearch