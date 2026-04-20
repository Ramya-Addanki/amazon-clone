import { useNavigate } from "react-router-dom";

export default function Navbar({ cartCount }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <h3 className="text-white" style={{ cursor: "pointer" }} onClick={() => navigate("/home")}>
        🛒 Amazon Clone
      </h3>

      <div>
        <button className="btn btn-warning me-3" onClick={() => navigate("/cart")}>
          Cart ({cartCount})
        </button>

        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}