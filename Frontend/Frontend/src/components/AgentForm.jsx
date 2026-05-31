import { useState } from "react";
import { createAgent } from "../services/agentServices";

function AgentForm({ onAgentCreated }) {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    system_prompt: "",
    model: "llama-3.1-8b-instant",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);
      console.log("create form -- form data :::", formData)
      await createAgent(formData);

      setFormData({
        name: "",
        role: "",
        system_prompt: "",
        model: "gpt-4o-mini",
      });

      onAgentCreated?.();
      
    } catch (error) {
      console.error("Error creating agent:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-full">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-slate-800">
          New Agent
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          Configure and create a new AI agent.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Agent Name */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Agent Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="Research Agent"
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
            required
          />
        </div>

        {/* Role */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Role
          </label>

          <input
            type="text"
            name="role"
            placeholder="Research Assistant"
            value={formData.role}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
            required
          />
        </div>

        {/* Model */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Model
          </label>

          <select
            name="model"
            value={formData.model}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
          >
            <option value="llama-3.1-8b-instant">llama-3.1-8b-instant</option>
            <option value="llama-3.1-8b-instant">llama-3.3-70b-versatile</option>
          </select>
        </div>

        {/* System Prompt */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            System Prompt
          </label>

          <textarea
            name="system_prompt"
            rows="8"
            placeholder="You are an AI research assistant that helps users analyze and summarize information..."
            value={formData.system_prompt}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none resize-none"
            required
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 rounded-lg transition"
          >
            {isSubmitting ? "Creating..." : "Create Agent"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AgentForm;