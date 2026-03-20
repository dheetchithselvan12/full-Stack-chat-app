function Button({ text, loading, onClick, type = "submit" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className="w-full py-2 rounded-md bg-blue-600 text-white font-medium cursor-pointer hover:bg-blue-700 transition disabled:bg-gray-400"
    >
      {loading ? "Loading..." : text}
    </button>
  );
}

export default Button;
