import {
  ShoppingBagIcon,
  TagIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import MenuItemMobile from "./MenuItemMobile";
import MobileSearchBar from "./MobileSearchBar";

const MobileMenu = () => {
  return (
    <nav className="relative z-10 w-full overflow-auto bg-white pb-2 sm:max-w-sm">
      <MobileSearchBar /> 
      <div className="h-2" />
      <div>
        <MenuItemMobile url="/categories" label="Categories" icon={TagIcon} />

        <MenuItemMobile url="/login" label="Login" icon={UserIcon} />
        <MenuItemMobile url="/cart" label="Cart" icon={ShoppingBagIcon} />
      </div>
    </nav>
  );
};

export default MobileMenu;
