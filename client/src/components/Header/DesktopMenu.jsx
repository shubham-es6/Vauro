import {
  TagIcon,
  UserIcon,
  ShoppingBagIcon,
} from "@heroicons/react/24/outline";
import MenuItem from "./MenuItem";
import { useSelector } from "react-redux";

const DesktopMenu = () => {
  const { cartItems } = useSelector((state) => state.cart);
  console.log(cartItems);

  return (
    <nav className="hidden items-center sm:flex sm:ml-6 sm:space-x-8 ">
      <MenuItem url="/categories" label="Categories" icon={TagIcon} />
      <MenuItem url="/login" label="Login" icon={UserIcon} />

      <div className="flex items-center gap-2">
        <MenuItem url="/cart" label="Cart" icon={ShoppingBagIcon} />
        {cartItems.length > 0 && (
          <span className="min-w-5 rounded-full bg-indigo-700 text-center text-sm font-semibold text-white">
            {cartItems.length}
          </span>
        )}
      </div>
    </nav>
  );
};

export default DesktopMenu;
