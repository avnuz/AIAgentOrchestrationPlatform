import { useEffect, useRef, useState } from "react";

const ChatDrawer = ({ isOpen, agent, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [wsReady, setWsReady] = useState(false);

  const wsRef = useRef(null);
  const sessionId = useRef(crypto.randomUUID());
  const hasInitialized = useRef(false);

  // WebSocket
  useEffect(() => {
    if (!isOpen || !agent) return;

    const ws = new WebSocket(
      `ws://localhost:8000/ws/chat/${sessionId.current}`
    );

    wsRef.current = ws;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWsReady(false);

    ws.onopen = () => {
      // ONLY INIT SENT HERE
      ws.send(
        JSON.stringify({
          type: "init",
          model: agent.model,
          system_prompt: agent.system_prompt,
          session_id: sessionId.current,
        })
      );
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      // ✅ backend confirms ready
      if (data.type === "ready") {
        setWsReady(true);
        return;
      }

      if (data.response) {
        setIsTyping(false);

        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.response },
        ]);
      }
    };

    ws.onerror = (err) => {
      console.error("WebSocket error:", err);
    };

    ws.onclose = () => {
      setWsReady(false);
    };

    return () => {
      ws.close();
      wsRef.current = null;
    };
  }, [isOpen, agent]);

  // Initial greeting
  useEffect(() => {
    if (isOpen && agent && !hasInitialized.current) {
      setMessages([
        {
          role: "assistant",
          content: `Hi, I am ${agent.name}. How can I help you?`,
        },
      ]);

      hasInitialized.current = true;
    }
  }, [isOpen, agent]);

  // 📤 SEND MESSAGE (FIXED FINAL)
  const sendMessage = () => {
    if (!input.trim()) return;

    const ws = wsRef.current;

    // ✅ HARD CHECK (REAL SAFE)
    if (!ws || ws.readyState !== WebSocket.OPEN || !wsReady) {
      console.log("WebSocket not ready yet");
      return;
    }

    const userMessage = {
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    // ✅ FIX MEMORY (use functional state safe approach)
    const updatedHistory = [...messages, userMessage];

    ws.send(
      JSON.stringify({
        message: input,
        model: agent.model,
        system_prompt: agent.system_prompt,
        session_id: sessionId.current,
        history: updatedHistory,
      })
    );

    setInput("");
  };

  return (
    <div
      className={`fixed top-0 right-0 h-full w-1/4 bg-white shadow-2xl z-50 transition-transform duration-300 flex flex-col ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Header */}
      <div className="p-4 border-b flex items-center justify-between font-semibold">
        <span>Chat with {agent?.name}</span>

        <button
          onClick={onClose}
          className="text-2xl hover:text-red-500 cursor-pointer"
        >
          ×
        </button>
      </div>

      {/* Messages */}
      <div className="p-4 flex-1 overflow-y-auto space-y-2 bg-gray-50">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-2 rounded-lg max-w-[80%] text-sm ${
              msg.role === "user"
                ? "bg-blue-600 text-white ml-auto"
                : "bg-white border"
            }`}
          >
            {msg.content}
          </div>
        ))}

        {isTyping && (
          <div className="bg-white border p-2 rounded-lg text-sm w-fit">
            typing...
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-3 border-t flex gap-2 bg-white">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border rounded px-3 py-2"
          placeholder="Type message..."
        />

        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-4 rounded cursor-pointer hover:bg-blue-700 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatDrawer;