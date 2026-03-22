import { useState } from "react"
import { books } from "../data/books"
import BookCard from "../components/BookCard"
import SearchBar from "../components/SearchBar"

export default function Home() {

    const [search, setSearch] = useState("")

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(search.toLowerCase())
    )

    return (

        <div className="max-w-6xl mx-auto px-4">

            <SearchBar search={search} setSearch={setSearch} />

            <div className="grid md:grid-cols-3 gap-6">

                {filteredBooks.map(book => (
                    <BookCard key={book.id} book={book} />
                ))}

            </div>

        </div>

    )

}