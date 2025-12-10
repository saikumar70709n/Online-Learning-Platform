import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Remove user from local storage
    localStorage.removeItem("user");

    // Redirect to login page after logout
    navigate("/login");
  }, [navigate]);

  return (
    <div className="flex justify-center items-center min-h-screen">
      <h2 className="text-2xl font-bold">Logging out...</h2>
    </div>
  );
}

export default Logout;
