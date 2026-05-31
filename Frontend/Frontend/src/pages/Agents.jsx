import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAgent } from "../services/agentServices";
import AgentList from "../components/AgentList";
import AgentForm from "../components/AgentForm";

function Agents() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const navigate = useNavigate();

  const loadAgents = async () => {
    getAgent()
      .then((response) => {
        setAgents(response);
      })
      .catch((error) => {
        console.error("Error loading agents:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadAgents();
  }, []);

  const handleAgentCreated = () => {
    setIsDrawerOpen(false);
    loadAgents();
  };

  const handleLogout = () => {
    // Clear authentication data
    localStorage.removeItem("token");
    localStorage.removeItem("user")
    sessionStorage.clear();

    // Redirect to login page
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-50 w-full">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Agent Management
            </h1>
            <p className="text-slate-500 mt-1">
              Manage and monitor your AI agents
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer"
            >
              + Create Agent
            </button>

            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-sm text-slate-500">Total Agents</p>
            <h2 className="text-2xl font-bold text-slate-800">
              {agents.length}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
            <p className="text-sm text-slate-500">Active Agents</p>
            <h2 className="text-2xl font-bold text-green-600">
              {agents.length}
            </h2>
          </div>
        </div>

        {/* Agent List */}
        {loading ? (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
            Loading agents...
          </div>
        ) : (
          <AgentList agents={agents} />
        )}

        {/* Backdrop */}
        {isDrawerOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-40"
            onClick={() => setIsDrawerOpen(false)}
          />
        )}

        {/* Drawer */}
        <div
          className={`fixed top-0 right-0 h-screen w-full sm:w-[500px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
            isDrawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-5 border-b">
            <h2 className="text-xl font-semibold text-slate-800">
              Create Agent
            </h2>

            <button
              onClick={() => setIsDrawerOpen(false)}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          {/* Drawer Content */}
          <div className="p-6 overflow-y-auto h-[calc(100vh-80px)]">
            <AgentForm onAgentCreated={handleAgentCreated} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Agents;