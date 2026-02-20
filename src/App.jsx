import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { login, logout, checkloggedin } from "./context/AuthSlice";
import { getlocalstorage, setlocalstorage } from "./utils/Localstorage";
function App() {
  const dispatch = useDispatch();


  const { user, role, status } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!localStorage.getItem("employees")) {
      setlocalstorage();
    }
  }, []);



  useEffect(() => {
    const storedUser = localStorage.getItem("authUser");

    if (storedUser) {
      dispatch(checkloggedin(JSON.parse(storedUser)));
    }
  }, [dispatch]);

  // Login logic
  function handleLogin(email, password) {

    const { employeesData, adminData } = getlocalstorage();

    const adminUser = adminData.find(
      (admin) => admin.email === email && admin.password === password
    );

    const employeeUser = employeesData.find(
      (emp) => emp.email === email && emp.password === password
    );

    if (adminUser) {
      const data = {
        user: adminUser,
        role: "admin",
      };

      localStorage.setItem("authUser", JSON.stringify(data));
      dispatch(login(data));
    }
    else if (employeeUser) {
      const data = {
        user: employeeUser,
        role: "employee",
      };

      localStorage.setItem("authUser", JSON.stringify(data));
      dispatch(login(data));
    }
    else {
      alert("Invalid credentials");
    }
  }

  return (
    <>
      {!status && <Login handleLogin={handleLogin} />}

      {status && role === "employee" && <EmployeeDashboard />}

      {status && role === "admin" && <AdminDashboard />}
    </>
  );
}

export default App;
