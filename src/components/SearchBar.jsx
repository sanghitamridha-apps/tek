export default function SearchBar({ search, setSearch }) {

    return (

        <div className="my-6">

            <input
                type="text"
                placeholder="Search book..."
                className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-400"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

        </div>

    )

}