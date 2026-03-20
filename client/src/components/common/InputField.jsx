function InputField({
  id,
  label,
  type = "text",
  name,
  value,
  onChange,
  error,
  placeholder,
}) {
  return (
    <div className="mb-4 flex flex-col">
      <label htmlFor={id} className="mb-1 text-md font-bold text-white/90">
        {label}
      </label>
      <div className="bg-white/10 rounded p-2">
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`px-3 py-2 border-b outline-none transition w-full bg-transparent text-white placeholder:text-white/60 ${
            error
              ? "border-red-400 focus:bg-white/10 focus:rounded"
              : "border-white/40 focus:bg-white/10 focus:rounded"
          }`}
        />
      </div>
      {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
    </div>
  );
}
export default InputField;
