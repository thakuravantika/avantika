
import Home from "./home";

function Main({ showHome }) {
  return (
    <div className="main">
      <p>djbchfswdik.</p>
      {showHome && <Home />}
    </div>
  );
}

export default Main;