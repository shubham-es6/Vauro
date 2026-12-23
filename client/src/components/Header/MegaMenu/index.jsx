import { useState, useRef, useEffect } from "react";

import AllCategoriesMenuDisplay from "./AllCategoriesMenuDisplay";
import MegaMenuItem from "./MegaMenuItem";
import MenMenuDisplay from "./MenMenuDisplay";

const menuComponents = {
  "All Categories": AllCategoriesMenuDisplay,
  Men: MenMenuDisplay,
};

const MegaMenu = () => {
  const [currentMenu, setCurrentMenu] = useState(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setCurrentMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const menuRef = useRef(null);

  const CurrentMenuComponent = currentMenu ? menuComponents[currentMenu] : null;

  return (
    <>
      <nav className="relative z-50 mx-auto hidden max-w-7xl gap-10 bg-white px-3 py-2.5 sm:px-4 lg:flex">
        <MegaMenuItem
          currentMenu={currentMenu}
          setCurrentMenu={setCurrentMenu}
          label="All Categories"
        />
        <MegaMenuItem
          currentMenu={currentMenu}
          setCurrentMenu={setCurrentMenu}
          label="Men"
        />
        <MegaMenuItem
          currentMenu={currentMenu}
          setCurrentMenu={setCurrentMenu}
          label="Women"
        />
        <MegaMenuItem
          currentMenu={currentMenu}
          setCurrentMenu={setCurrentMenu}
          label="Kids"
        />
        <MegaMenuItem
          currentMenu={currentMenu}
          setCurrentMenu={setCurrentMenu}
          label="Collections"
        />
        <MegaMenuItem
          currentMenu={currentMenu}
          setCurrentMenu={setCurrentMenu}
          label="Watches"
        />
        <MegaMenuItem
          currentMenu={currentMenu}
          setCurrentMenu={setCurrentMenu}
          label="Shoes"
        />
        <MegaMenuItem
          currentMenu={currentMenu}
          setCurrentMenu={setCurrentMenu}
          label="Accessories"
        />
        <MegaMenuItem
          currentMenu={currentMenu}
          setCurrentMenu={setCurrentMenu}
          label="Sale"
        />
      </nav>

      <div ref={menuRef}>
        {CurrentMenuComponent && <CurrentMenuComponent />}
      </div>
    </>
  );
};

export default MegaMenu;
