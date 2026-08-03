import { Routes, Route } from "react-router-dom";

import Header from "./components/header.jsx";
import Sidebar from "./components/sidebar.jsx";
import Main from "./components/main.jsx";
import Footer from "./components/footer.jsx";

import "./App.css";

import Home from "./components/pages/home.jsx";
import About from "./components/pages/about .jsx";
import Contact from "./components/pages/contact.jsx";
import Help from "./components/pages/help.jsx";

function App(){

  return(
    <>
    <Header/>
   <div className="container">
    <Sidebar />
    <Main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Help" element={<Help />} />
      </Routes>
    </Main>
</div>
    <Footer/>
    </>

  );
}
export default App;