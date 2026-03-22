import { Link } from "react-router-dom"

export default function BookCard({ book }) {

    return (

        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">

            <h2 className="text-lg font-semibold">
                {book.title}
            </h2>

            <p className="text-gray-500 mb-4">
                {book.author}
            </p>

            <Link
                to={`/summary/${book.id}`}
                className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
            >
                Read Summary
            </Link>

        </div>

    )

}