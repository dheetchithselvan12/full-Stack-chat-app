import { useContext } from "react";
import AuthContext from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function PopupMenu() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="absolute top-12 right-0 md:left-0 shadow-lg rounded-lg w-40 p-3 z-10 border-white/30 bg-gray-600">
      <ul className="space-y-2 ">
        <li className="hover:bg-gray-500 p-2 rounded cursor-pointer">
          <a href="/profile">Edit Profile</a>
        </li>
        <hr className="opacity-30" />
        <li className="hover:bg-gray-500 bg-gray-600 p-2 rounded cursor-pointer">
          <p onClick={handleLogout}>Logout</p>
        </li>
      </ul>
    </div>
  );
}

export default PopupMenu;
