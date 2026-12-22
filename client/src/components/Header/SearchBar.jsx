import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const SearchBar = () => {
  return (
    <div className="relative w-full hidden lg:block">
      <MagnifyingGlassIcon className="text-slate-400 h-4 w-4 absolute left-3 top-3 " />
      <input
        type="search"
        placeholder="What are you looking for?"
        className="h-10 w-full rounded-lg bg-slate-200 px-4 pl-10 text-sm outline-slate-600 transition-all placeholder:text-shadow-amber-500"
      />
    </div>
  );
};

export default SearchBar;
