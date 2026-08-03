

// function Sidebar({ setShowHome }) {
//   return (
//     <div className="sidebar">
//       <ul>
//         <li>Home</li>
//         <li>About us</li>
//         <li>Contact</li>
//         <li>Help</li>
//       </ul>
//     </div>
//   );
// }

// export default Sidebar;






import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/about">About Us</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>

        <li>
          <Link to="/help">Help</Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;