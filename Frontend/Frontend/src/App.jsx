import AgentDetails from "./pages/AgentDetails";
import Agents from "./pages/Agents";
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "./pages/Login";

function App() {
  return (
     <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/agents" element={<Agents />}/>
          <Route path="/agents/:id" element={<AgentDetails />} />
        </Routes>
     </BrowserRouter>
  );
}

export default App;