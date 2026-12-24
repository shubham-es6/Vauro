import { Link } from "react-router-dom";

const LinkItem = ({ url, label }) => {
  return (
    <div>
      <Link
        to={url}
        className="text-sm text-slate-700 transition-all hover:text-slate-900 hover:underline;"
      >
        {label}
      </Link>
    </div>
  );
};

export default LinkItem;
