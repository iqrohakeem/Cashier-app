import { Outlet, useLocation } from "react-router-dom";

function ProtectedRoutes() {
  const { pathname } = useLocation();
  const tokenProtected = ["/"];
  const token = localStorage.getItem("token") ?? "";
  if (tokenProtected.includes(pathname)) {
    if (!token) {
      const redirecturl = "/login";
      window.location.href = redirecturl;
      return null;
    }
  }
  return <Outlet />
}

export default ProtectedRoutes