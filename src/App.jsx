import { useEffect, useState } from "react";
import UserCard from "./components/UserCard";
import SkeletonCard from "./components/SkeletonCard";

export const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const url = new URL(import.meta.env.VITE_API_URL);
        url.searchParams.append("page", page);
        url.searchParams.append("limit", 8);

        const response = await fetch(url.toString());
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const result = await response.json();
        setUsers(result.data.data);
        setTotalPages(result.data.totalPages || 1);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchUsers();
  }, [page]);

  console.log(users);

  if (error) return <div className="text-center p-10 text-red-500 font-bold">Error: {error}</div>;

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-10">Random Users Directory</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">{loading ? Array.from({ length: 8 }).map((_, index) => <SkeletonCard key={index} />) : users.map((user) => <UserCard key={user.login.uuid} user={user} />)}</div>

        <div className="flex justify-center items-center mt-12 space-x-6">
          <button
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            disabled={page === 1}
            className="cursor-pointer px-5 py-2.5 bg-indigo-600 text-white rounded-lg font-semibold shadow-sm disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-indigo-700 transition-colors"
          >
            Previous
          </button>
          <span className="text-lg font-medium text-gray-800">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={page === totalPages}
            className="cursor-pointer px-5 py-2.5 bg-indigo-600 text-white rounded-lg font-semibold shadow-sm disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-indigo-700 transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </main>
  );
};

export default App;
