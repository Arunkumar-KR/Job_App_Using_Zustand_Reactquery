import { useState, useEffect } from "react";

export default function SearchBar({ setSearch }) {

  const [input, setInput] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(input.trim().toLowerCase());
    }, 300); // ✅ debounce

    return () => clearTimeout(timer);
  }, [input, setSearch]);

  return (
    <input
      type="text"
      placeholder="Search jobs..."
      className="border p-2 rounded w-full outline-none focus:ring-2"
      value={input}
      onChange={(e) => setInput(e.target.value)}
    />
  );
}