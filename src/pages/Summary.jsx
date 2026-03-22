import { useParams } from "react-router-dom"
import { books } from "../data/books"
import ReactMarkdown from "react-markdown"
import { useEffect, useState } from "react"

export default function Summary() {

    const { id } = useParams()

    const book = books.find(b => b.id === Number(id))

    const [content, setContent] = useState("")

    useEffect(() => {

        fetch(`/summaries/${book.summaryFile}`)
            .then(res => res.text())
            .then(text => setContent(text))

    }, [book])

    return (

        <div className="max-w-3xl mx-auto px-6 py-12">

            <h1 className="text-4xl font-bold mb-2">
                {book.title}
            </h1>

            <p className="text-gray-500 mb-10">
                by {book.author}
            </p>

            <div className="bg-white rounded-xl shadow-md p-10">

                <article className="prose prose-lg max-w-none prose-indigo">

                    <ReactMarkdown>
                        {content}
                    </ReactMarkdown>

                </article>

            </div>

        </div>

    )

}