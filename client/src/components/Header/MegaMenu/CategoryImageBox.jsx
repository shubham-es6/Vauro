import { Link } from "react-router-dom";

const CategoryImageBox = ({ url, imageUrl, label, fullHeight = false }) => {
  return (
    <Link to={url} className="relative block rounded-xl overflow-hidden ">
      <span className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2   block transform rounded-lg bg-white px-3 py-2 text-center text-sm font-semibold uppercase tracking-wide">
        {label}
      </span>
      <img
        src={imageUrl}
        alt={label}
        className={`${fullHeight ? "h-full" : "h-64"} w-full rounded-xl object-cover object-top transform transition-transform duration-500 hover:scale-105`}
      />
    </Link>
  );
};

export default CategoryImageBox;
