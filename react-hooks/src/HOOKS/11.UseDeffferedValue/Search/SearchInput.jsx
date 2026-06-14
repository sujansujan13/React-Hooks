const SearchInput = ({ value, onChange }) => {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search treks (e.g., Annapurna)..."
      className="w-full p-2 rounded-sm border-2 border-blue-100 text-white placeholder:text-white outline-none shadow-lg transition-all text-lg"
    />
  );
};

export default SearchInput;
