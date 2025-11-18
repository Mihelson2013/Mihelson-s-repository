import Gate from "./Gate";
import Home from "./Home";
import Login from "./Login";
import Users from "./Users";
import Profile from "./Profile";
import { useState } from "react";
import {
  BrowserRouter,
  Link,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
export default function App() {
  //сессия из GATE
  const [session, setSession] = useState(undefined);
  function Private() {
    if (session === undefined) return "Загрузка...";
    if (session === null) return <Navigate to="/login" replace />;
    return <Outlet />;
  }
  return (
    <BrowserRouter>
      {/* 1. мы получили информацию по сессии */}
      <Gate onSession={setSession} />
      <nav>
        <Link to="/">Домашняя</Link>
        <Link to="/users">Пользователи</Link>
        <Link to="/profile">Профиль</Link>
      </nav>
      <Routes>
        {/* Госетевой вход */}
        <Route path="/login" element={<Login session={session} />} />
        {/* Защищенные страницы */}
        <Route element={<Private />}>
          <Route path="/" element={<Home />}></Route>
          <Route path="/users" element={<Users />}></Route>
          <Route
            path="/profile"
            element={<Profile session={session} />}
          ></Route>
        </Route>
        {/* Любой другой path */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
