export default function NotFound({ id }) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-black text-white">
      <p className="text-3xl">This News with {id} id was not found!</p>
    </div>
  );
}
