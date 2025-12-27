import React, { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";

function App() {
  const [page, setPage] = useState("login");

  return (
    <>
      {page === "login" ? (
        <Login goSignup={() => setPage("signup")} />
      ) : (
        <Signup goLogin={() => setPage("login")} />
      )}
    </>
  );
}

export default App;
