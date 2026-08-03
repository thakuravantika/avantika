

function Sidebar({ setShowHome }) {
  return (
    <div className="sidebar">
      <ul>
        <li onClick={() => setShowHome(true)}>Home</li>
        <li>About us</li>
        <li>Contact</li>
        <li>Help</li>
      </ul>
    </div>
  );
}

export default Sidebar;