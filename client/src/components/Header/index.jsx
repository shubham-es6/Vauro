import { useState } from "react";

import DesktopMenu from "./DesktopMenu";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import MobileMenuIcon from "./MobileMenuIcon";
import MobileMenu from "./MobileMenu";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full border-b border-slate-300 bg-white">
      <div className="relative z-50 max-w-7xl mx-auto">
        <div className="relative flex h-14 w-full items-center justify-between gap-10 px-4 xl:px-0">
          {/* LOGO */}
          <Logo />
          <SearchBar />
          <DesktopMenu />
          <MobileMenuIcon isOpen={isOpen} setIsOpen={setIsOpen} />
        </div>
      </div>
      <div>{isOpen && <MobileMenu />}</div>
    </header>
  );
};

export default Header;
