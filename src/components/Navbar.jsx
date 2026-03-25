import { Link } from "react-router-dom"
export default function Navbar() {
    return (
        <nav className="bg-white shadow-sm border-b">
            <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between">

                <Link to="/">
                    <h1 className="text-xl font-bold text-indigo-600 cursor-pointer">
                        BookSummaries
                    </h1>
                </Link>

            </div>
        </nav>
    )
}