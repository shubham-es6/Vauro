const MegaMenuItem = ({ label, currentMenu, setCurrentMenu }) => {
  return (
    <button
      onClick={() => {
        if (currentMenu != label) {
          setCurrentMenu(label);
        } else {
          setCurrentMenu(null);
        }
      }}
      className="text-sm font-medium text-slate-700 hover:text-slate-900 "
    >
      {label}
    </button>
  );
};

export default MegaMenuItem;
