import {useState} from 'react'

export function useGoogleBooks() {
    const [results, setResults] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)

    async function searchBooks(query) {
        setLoading(true)
        try {
            const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&key=${import.meta.env.VITE_GOOGLE_BOOKS_API_KEY}`)
            const returnedData = await response.json()
            setResults(returnedData.items)
        } catch(error) {
            setError(error)
        } finally {
            setLoading(false)
        }
    }

    return {
        results,
        loading,
        error,
        searchBooks
    }
}