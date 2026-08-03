import { useState } from "react";
import Header from "./components/header.jsx";
import Sidebar from "./components/sidebar.jsx";
import Main from "./components/main.jsx";
import Footer from "./components/footer.jsx";

import "./App.css";


function App(){
  const [showHome, setShowHome] = useState(false);

  return(
    <>
    <Header/>
   <div className="container">
    <Sidebar setShowHome={setShowHome}/>
    <Main showHome={showHome}/>
</div>
    <Footer/>
    </>

  );
}

export default App;