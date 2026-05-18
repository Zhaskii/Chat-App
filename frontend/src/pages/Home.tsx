"use client";

import { useEffect, useRef } from "react";
import { Formik, Form } from "formik";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { clearAuth, getAccessToken, getStoredUser } from "../lib/auth";
import { disconnectSocket } from "../lib/socket";
import {
  useChatSocket,
  useChatStatsQuery,
  useMessagesQuery,
  useSendMessageMutation,
} from "../hooks/use-chat";
import { getErrorMessage } from "../lib/get-error-message";

function getDisplayName(firstName: string, lastName: string) {
  return `${firstName} ${lastName}`.trim();
}

function getInitials(firstName: string, lastName: string) {
  return `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase();
}

export default function Home() {
  const navigate = useNavigate();
  const endRef = useRef<HTMLDivElement>(null);
  const currentUser = getStoredUser();
  const token = getAccessToken();

  const {
    data: messages = [],
    isLoading: messagesLoading,
    isError: messagesError,
  } = useMessagesQuery();
  const { data: stats, isLoading: statsLoading } = useChatStatsQuery();
  const sendMessage = useSendMessageMutation();

  useChatSocket(token);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleLogout = () => {
    clearAuth();
    disconnectSocket();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const handleSend = (
    values: { message: string },
    { resetForm }: { resetForm: () => void },
  ) => {
    const content = values.message.trim();
    if (!content) return;
    sendMessage.mutate(content, {
      onSuccess: () => resetForm(),
      onError: (err) =>
        toast.error(getErrorMessage(err, "Failed to send message")),
    });
  };

  const statItems = [
    {
      label: "Total Users",
      value: stats?.totalUsers ?? 0,
      icon: <UsersIcon />,
    },
    { label: "Messages", value: stats?.totalMessages ?? 0, icon: <ChatIcon /> },
    {
      label: "Online Now",
      value: stats?.onlineCount ?? 0,
      icon: <OnlineIcon />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* ── TOP NAV ── */}
      <header className="bg-[#1C5E20] text-white px-5 md:px-8 py-3.5 flex items-center justify-between shadow-md flex-shrink-0">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-white/15 rounded flex items-center justify-center">
            <ChatIcon className="w-4 h-4" />
          </div>
          <span className="font-black tracking-widest text-sm uppercase">
            Chat.App
          </span>
        </div>

        {/* User actions */}
        <div className="flex items-center gap-3">
          {currentUser && (
            <span className="hidden sm:block text-white/75 text-sm font-medium">
              {getDisplayName(currentUser.firstName, currentUser.lastName)}
            </span>
          )}
          <button
            onClick={() => navigate("/edit")}
            title="Edit profile"
            className="w-8 h-8 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <PersonIcon />
          </button>
          <button
            onClick={handleLogout}
            title="Logout"
            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-wider px-3 py-1.5 rounded transition-colors"
          >
            <LogoutIcon />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* ── MAIN ── */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 md:px-6 py-6 grid grid-cols-1 md:grid-cols-4 gap-5 min-h-0">
        {/* ── SIDEBAR ── */}
        <aside className="md:col-span-1 flex flex-col gap-4">
          {/* Stats card */}
          <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-0">
            <p className="text-[0.6rem] font-black tracking-[0.2em] uppercase text-gray-400 mb-4">
              Overview
            </p>
            {statItems.map(({ label, value, icon }, i) => (
              <div key={label}>
                <div className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-2xl font-black text-gray-900 leading-none">
                      {statsLoading ? (
                        <span className="text-gray-300">—</span>
                      ) : (
                        value
                      )}
                    </p>
                    <p className="text-[0.6rem] font-bold tracking-widest uppercase text-gray-400 mt-0.5">
                      {label}
                    </p>
                  </div>
                  <div className="text-[#1C5E20] opacity-40">{icon}</div>
                </div>
                {i < statItems.length - 1 && (
                  <div className="h-px bg-gray-100" />
                )}
              </div>
            ))}
          </div>

          {/* Current user card */}
          {currentUser && (
            <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#1C5E20] flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs font-black">
                  {getInitials(currentUser.firstName, currentUser.lastName)}
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900 truncate">
                  {getDisplayName(currentUser.firstName, currentUser.lastName)}
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  <span className="text-[0.6rem] text-gray-400 font-semibold tracking-wide">
                    Online
                  </span>
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* ── CHAT PANEL ── */}
        <section
          className="md:col-span-3 flex flex-col"
          style={{ height: "calc(100vh - 120px)", minHeight: "480px" }}
        >
          <div className="flex-1 bg-white border border-gray-200 rounded-lg flex flex-col overflow-hidden">
            {/* Chat header */}
            <div className="px-5 py-3.5 border-b border-gray-100 flex items-center gap-3 flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-[#1C5E20]/10 flex items-center justify-center">
                <ChatIcon className="text-[#1C5E20]" />
              </div>
              <div>
                <p className="text-sm font-black text-gray-900 leading-none">
                  General Chat
                </p>
                <p className="text-[0.6rem] text-gray-400 font-medium mt-0.5">
                  {statsLoading ? "—" : `${stats?.onlineCount ?? 0} online`}
                </p>
              </div>
            </div>

            {/* Message list */}
            <div className="flex-1 overflow-y-auto px-5 py-4 bg-gray-50 space-y-3">
              {messagesLoading ? (
                <div className="flex justify-center items-center h-full">
                  <div className="w-7 h-7 border-2 border-[#1C5E20] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : messagesError ? (
                <p className="text-center text-red-400 text-sm mt-12">
                  Failed to load messages.
                </p>
              ) : messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-2 text-gray-300">
                  <ChatIcon className="w-10 h-10" />
                  <p className="text-sm font-medium">
                    No messages yet. Say hello!
                  </p>
                </div>
              ) : (
                messages.map((msg) => {
                  const isMe = msg.sender.id === currentUser?.id;
                  const senderName = getDisplayName(
                    msg.sender.firstName,
                    msg.sender.lastName,
                  );
                  const initials = getInitials(
                    msg.sender.firstName,
                    msg.sender.lastName,
                  );

                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-2.5 ${isMe ? "flex-row-reverse" : "flex-row"}`}
                    >
                      {/* Avatar */}
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-[0.6rem] font-black self-end ${isMe ? "bg-[#1C5E20] text-white" : "bg-gray-200 text-gray-600"}`}
                      >
                        {initials}
                      </div>

                      {/* Bubble */}
                      <div
                        className={`flex flex-col max-w-[72%] ${isMe ? "items-end" : "items-start"}`}
                      >
                        <span className="text-[0.58rem] font-bold text-gray-400 uppercase tracking-wide mb-1 px-1">
                          {isMe ? "You" : senderName}
                        </span>
                        <div
                          className={`px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                            isMe
                              ? "bg-[#1C5E20] text-white rounded-2xl rounded-tr-sm"
                              : "bg-white text-gray-800 border border-gray-200 rounded-2xl rounded-tl-sm"
                          }`}
                        >
                          {msg.content}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={endRef} />
            </div>

            {/* Input bar */}
            <div className="px-4 py-3.5 border-t border-gray-100 bg-white flex-shrink-0">
              <Formik initialValues={{ message: "" }} onSubmit={handleSend}>
                {({ values, handleChange }) => (
                  <Form className="flex items-center gap-2">
                    <input
                      name="message"
                      type="text"
                      autoComplete="off"
                      placeholder="Type a message…"
                      value={values.message}
                      onChange={handleChange}
                      disabled={sendMessage.isPending}
                      className="flex-1 bg-gray-100 rounded-full px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-[#1C5E20]/20 focus:bg-white border border-transparent focus:border-[#1C5E20]/30 transition-all disabled:opacity-50"
                    />
                    <button
                      type="submit"
                      disabled={
                        sendMessage.isPending ||
                        messagesLoading ||
                        !values.message.trim()
                      }
                      className="w-10 h-10 bg-[#1C5E20] hover:bg-[#144317] disabled:opacity-40 disabled:cursor-not-allowed rounded-full flex items-center justify-center flex-shrink-0 transition-colors"
                    >
                      {sendMessage.isPending ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <SendIcon />
                      )}
                    </button>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

// ── Inline SVG Icons (replaces @mui/icons-material) ──────────

function ChatIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function UsersIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function OnlineIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
  );
}

function PersonIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function LogoutIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

function SendIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}
