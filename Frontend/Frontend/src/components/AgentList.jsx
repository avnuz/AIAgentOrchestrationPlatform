import { useNavigate } from "react-router-dom";

function AgentList({ agents = [] }) {

  const navigate = useNavigate();

  if (agents.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
        <p className="text-slate-500">No Agents Found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
      {agents.map((agent) => (
        <div
          key={agent.id}
          className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200"
        >
          <div className="p-5">
            {/* Avatar + Status */}
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-blue-600 font-semibold text-lg">
                  {agent.name?.charAt(0)?.toUpperCase()}
                </span>
              </div>

              <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
                Active
              </span>
            </div>

            {/* Agent Details */}
            <h3 className="text-lg font-semibold text-slate-800 truncate">
              {agent.name}
            </h3>

            <p className="text-slate-500 mt-2">
              {agent.role}
            </p>

            {/* Footer */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex justify-between items-center">
              <span className="text-sm text-slate-400">
                Agent ID: {agent.id}
              </span>

              <button onClick={() => navigate(`/agents/${agent.id}`)} className="text-blue-600 hover:text-blue-700 text-sm font-medium cursor-pointer">
                View Details
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AgentList;