import { Outlet } from "react-router-dom";

import Header from "@components/Header";
import Footer from "@components/Footer";

const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-200">
      <Header />

      <div className="h-14.25 lg:h-24.25"></div>

      <div className="grow">
        <Outlet />
      </div>

      <Footer />
    </div>
  );
};

export default Layout;
