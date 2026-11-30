import { Routes, Route } from "react-router";
import Landing from "./pages/Landing";
import Pilots from "./pages/Pilots";
import Mods from "./pages/Mods";
import Mechs from "./pages/Mechs";
import Implants from "./pages/Implants";
import Weapons from "./pages/Weapons";

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/weapons" element={<Weapons />} />
        <Route path="/implants" element={<Implants />} />
        <Route path="/mechs" element={<Mechs />} />
        <Route path="/mods" element={<Mods />} />
        <Route path="/pilots" element={<Pilots />} />
        <Route path="/" element={<Landing />} />
      </Routes>
    </>
  )
}

export default App
