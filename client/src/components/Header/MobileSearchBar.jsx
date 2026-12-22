import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const MobileSearchBar = () => {
  return (
    <div className="relative w-full px-4 py-2 sm:hidden">
      <MagnifyingGlassIcon className="text-slate-400 h-4 w-4 absolute left-7 top-5 " />
      <input
        type="search"
        placeholder="What are you looking for?"
        className="h-10 w-full rounded-lg bg-slate-200 px-4 pl-10 text-sm outline-slate-600 transition-all placeholder:text-shadow-amber-500"
      />
    </div>
  );
};

export default MobileSearchBar;
