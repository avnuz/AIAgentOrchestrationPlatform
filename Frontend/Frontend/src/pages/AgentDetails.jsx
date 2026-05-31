import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAgentById } from "../services/agentServices";
import ChatDrawer from "../components/ChatDrawer";

const AgentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [agent, setAgent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openChat, setOpenChat] = useState(false);

  useEffect(() => {
    const fetchAgent = async () => {
      try {
        const data = await getAgentById(id);
        setAgent(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAgent();
  }, [id]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (!agent) return <p className="p-6 text-red-500">Agent not found</p>;

  // Open chat drawer
  const handleRun = () => {
    setOpenChat(true);
  };

  // Telegram Connect
  const handleTelegramConnect = () => {
    const botName = "AIOrchestrationPlatform_bot";
    const agentId = agent.id;

    const url = `https://t.me/${botName}?start=${agentId}`;

    window.open(url, "_blank");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate("/agents")}
        className="flex items-center gap-2 mb-6 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition cursor-pointer"
      >
        ← Back to Agents
      </button>

      {/* Agent Header */}
      <h1 className="text-2xl font-bold text-slate-800">{agent.name}</h1>
      <p className="text-gray-500 mt-1">{agent.role}</p>

      {/* Action Buttons */}
      <div className="mt-6 flex gap-4">
        <button
          onClick={handleRun}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition"
        >
          Run
        </button>

        <button
          onClick={handleTelegramConnect}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 cursor-pointer transition"
        >
          Connect to Telegram
        </button>
      </div>

      {/* Agent Details */}
      <div className="mt-6 bg-white p-5 border rounded-xl shadow-sm">
        <div className="space-y-3">
          <p>
            <b>ID:</b> {agent.id}
          </p>

          <p>
            <b>Model:</b> {agent.model}
          </p>

          <div>
            <b>System Prompt:</b>
            <p className="mt-2 text-gray-700 whitespace-pre-wrap">
              {agent.system_prompt}
            </p>
          </div>
        </div>
      </div>

      {/* Chat Drawer */}
      <ChatDrawer
        isOpen={openChat}
        onClose={() => setOpenChat(false)}
        agent={agent}
      />
    </div>
  );
};

export default AgentDetails;