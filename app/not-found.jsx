import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h1 className="text-6xl font-bold text-white">404</h1>
      <p className="mt-4 text-lg text-gray-300">Sorry, page not found!</p>

      <Link
        href="/"
        className="mt-6 px-5 py-2 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition"
      >
        Go back Home
      </Link>
    </div>
  );
}
