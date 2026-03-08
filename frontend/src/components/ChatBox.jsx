import { useEffect, useRef, useState } from "react";
import API from "../api/axios";

/**
 * ChatBox — Real-Time WebSocket Chat Component
 *
 * Props:
 *   roomName  — unique room identifier, e.g. "job_12_user_3_5"
 *   receiverId — the ID of the other participant
 *   receiverName — the name of the other participant (for display)
 *   onClose — callback to hide the chatbox
 */
function ChatBox({ roomName, receiverId, receiverName, onClose }) {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [connected, setConnected] = useState(false);
    const socketRef = useRef(null);
    const bottomRef = useRef(null);
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    // Load chat history from REST API
    useEffect(() => {
        API.get(`/chat/history/${roomName}/`)
            .then((res) => setMessages(res.data))
            .catch(() => { });
    }, [roomName]);

    // Set up WebSocket connection
    useEffect(() => {
        const token = localStorage.getItem("access_token");
        const ws = new WebSocket(`ws://127.0.0.1:8000/ws/chat/${roomName}/`);

        ws.onopen = () => {
            setConnected(true);
        };

        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            // Append the live message to our list
            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    sender: data.sender_id,
                    sender_name: data.sender_name,
                    content: data.message,
                    created_at: new Date().toISOString(),
                },
            ]);
        };

        ws.onclose = () => {
            setConnected(false);
        };

        socketRef.current = ws;

        return () => {
            ws.close();
        };
    }, [roomName]);

    // Auto-scroll to bottom on new message
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = () => {
        if (!input.trim() || !socketRef.current) return;
        socketRef.current.send(
            JSON.stringify({
                message: input,
                sender_name: user.name || "You",
                sender_id: user.id,
                receiver_id: receiverId,
            })
        );
        setInput("");
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <div style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            width: "360px",
            height: "500px",
            backgroundColor: "#fff",
            borderRadius: "20px",
            boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
            display: "flex",
            flexDirection: "column",
            zIndex: 9999,
            overflow: "hidden",
            border: "1px solid #eee",
        }}>
            {/* Header */}
            <div style={{
                backgroundColor: "#0F172A",
                padding: "16px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
            }}>
                <div>
                    <h3 style={{ color: "#fff", margin: 0, fontSize: "16px", fontWeight: "700" }}>
                        💬 {receiverName}
                    </h3>
                    <p style={{ color: connected ? "#4ade80" : "#f87171", margin: "4px 0 0 0", fontSize: "12px" }}>
                        {connected ? "● Online" : "○ Connecting…"}
                    </p>
                </div>
                <button
                    onClick={onClose}
                    style={{ background: "none", border: "none", color: "#aaa", fontSize: "20px", cursor: "pointer", lineHeight: 1 }}
                >✕</button>
            </div>

            {/* Messages List */}
            <div style={{
                flex: 1,
                overflowY: "auto",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                backgroundColor: "#f8fafc",
            }}>
                {messages.length === 0 && (
                    <p style={{ color: "#aaa", textAlign: "center", marginTop: "60px", fontSize: "14px" }}>
                        No messages yet. Say hello! 👋
                    </p>
                )}
                {messages.map((msg) => {
                    const isMe = String(msg.sender) === String(user.id);
                    return (
                        <div key={msg.id} style={{
                            display: "flex",
                            justifyContent: isMe ? "flex-end" : "flex-start",
                        }}>
                            <div style={{
                                maxWidth: "75%",
                                backgroundColor: isMe ? "#0F172A" : "#fff",
                                color: isMe ? "#fff" : "#000",
                                padding: "10px 14px",
                                borderRadius: isMe ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                                fontSize: "14px",
                                lineHeight: "1.5",
                                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                            }}>
                                {!isMe && (
                                    <p style={{ fontSize: "11px", color: "#999", margin: "0 0 4px 0", fontWeight: "600" }}>
                                        {msg.sender_name}
                                    </p>
                                )}
                                {msg.content}
                            </div>
                        </div>
                    );
                })}
                <div ref={bottomRef} />
            </div>

            {/* Input Bar */}
            <div style={{
                padding: "12px 16px",
                borderTop: "1px solid #eee",
                display: "flex",
                gap: "10px",
                alignItems: "center",
                backgroundColor: "#fff",
            }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type a message…"
                    style={{
                        flex: 1,
                        padding: "10px 16px",
                        borderRadius: "50px",
                        border: "1px solid #e2e8f0",
                        fontSize: "14px",
                        outline: "none",
                        backgroundColor: "#f8fafc",
                    }}
                />
                <button
                    onClick={sendMessage}
                    style={{
                        backgroundColor: "#0F172A",
                        color: "#fff",
                        border: "none",
                        borderRadius: "50%",
                        width: "40px",
                        height: "40px",
                        cursor: "pointer",
                        fontSize: "18px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >→</button>
            </div>
        </div>
    );
}

export default ChatBox;
