import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import BottomNav from "./components/BottomNav/BottomNav";

function App() {
  return (
    <>
      <Header />
      <main className="pb-16 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}

export default App;
