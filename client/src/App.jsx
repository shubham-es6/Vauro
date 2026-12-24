import Header from "@components/Header";
import Footer from "@components/Footer";
import HomeScreen from "@screens/Home";

const App = () => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-200">
      <Header />

      <div className="h-14.25 lg:h-24.25"></div>

      <div className="grow">
        <HomeScreen />
      </div>

      <Footer />
    </div>
  );
};

export default App;
