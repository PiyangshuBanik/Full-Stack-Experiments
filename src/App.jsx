import { useState } from "react";
import Login from "./components/Login";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import ThemeToggle from "./components/ThemeToggle";
import "./App.css";


const App = () => {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "app dark" : "app"}>
      <ThemeToggle toggle={() => setDark(!dark)} />

      <div className="card"><Login /></div>
      <div className="card"><ProductList /></div>
      <div className="card"><Cart /></div>
    </div>
  );
};

export default App;
