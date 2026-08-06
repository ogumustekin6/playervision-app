"use client";

import Link from "next/link";
import { useState } from "react";

type Conversation = {
  id: number;
  name: string;
  role: string;
  initials: string;
  lastMessage: string;
  time: string;
  unread: number;
  verified: boolean;
  location: string;
};

type ChatMessage = {
  id: number;
  sender: "player" | "contact";
  text: string;
  time: string;
};

const conversations: Conversation[] = [
  {
    id: 1,
    name: "Feyenoord Academy",
    role: "Verified club",
    initials: "FA",
    lastMessage: "We watched your highlights and would like to speak with you.",
    time: "10:45",
    unread: 2,
    verified: true,
    location: "Rotterdam, Netherlands",
  },
  {
    id: 2,
    name: "David Williams",
    role: "Verified scout",
    initials: "DW",
    lastMessage: "Thank you for sending your latest match footage.",
    time: "Yesterday",
    unread: 0,
    verified: true,
    location: "London, United Kingdom",
  },
  {
    id: 3,
    name: "Elite Football Agency",
    role: "Verified agent",
    initials: "EF",
    lastMessage: "We may have an interesting opportunity for you.",
    time: "Monday",
    unread: 0,
    verified: true,
    location: "Amsterdam, Netherlands",
  },
  {
    id: 4,
    name: "PlayerVision Support",
    role: "Support team",
    initials: "PV",
    lastMessage: "Welcome to PlayerVision. Complete your profile to get noticed.",
    time: "3 days",
    unread: 0,
    verified: false,
    location: "PlayerVision",
  },
];

const initialMessages: Record<number, ChatMessage[]> = {
  1: [
    {
      id: 1,
      sender: "contact",
      text: "Hello Ozcan, we viewed your PlayerVision profile and watched your highlights.",
      time: "10:38",
    },
    {
      id: 2,
      sender: "contact",
      text: "We would like to receive more information about your current club and availability.",
      time: "10:39",
    },
    {
      id: 3,
      sender: "player",
      text: "Thank you for your interest. I would be happy to provide more information.",
      time: "10:42",
    },
  ],
  2: [
    {
      id: 1,
      sender: "contact",
      text: "Thank you for sending your latest match footage.",
      time: "Yesterday",
    },
  ],
  3: [
    {
      id: 1,
      sender: "contact",
      text: "We may have an interesting opportunity for you.",
      time: "Monday",
    },
  ],
  4: [
    {
      id: 1,
      sender: "contact",
      text: "Welcome to PlayerVision. Complete your profile to become visible to clubs and scouts.",
      time: "3 days ago",
    },
  ],
};

export default function MessagesPage() {
  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] =
    useState<Record<number, ChatMessage[]>>(initialMessages);

  const selectedConversation =
    conversations.find((conversation) => conversation.id === selectedId) ??
    conversations[0];

  const filteredConversations = conversations.filter((conversation) =>
    conversation.name.toLowerCase().includes(search.toLowerCase())
  );

  function sendMessage() {
    const cleanMessage = message.trim();

    if (!cleanMessage) return;

    const newMessage: ChatMessage = {
      id: Date.now(),
      sender: "player",
      text: cleanMessage,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((currentMessages) => ({
      ...currentMessages,
      [selectedId]: [
        ...(currentMessages[selectedId] ?? []),
        newMessage,
      ],
    }));

    setMessage("");
  }

  return (
    <main className="messages-page">
      <aside className="sidebar">
        <Link href="/dashboard" className="brand">
          <span className="brand-icon">PV</span>
          <span>PLAYERVISION</span>
        </Link>

        <nav className="navigation">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/dashboard/profile">My profile</Link>
          <Link href="/dashboard/videos">Videos</Link>
          <Link href="/dashboard/statistics">Statistics</Link>
          <Link href="/dashboard/matches">Matches</Link>
          <Link href="/dashboard/career">Career</Link>
          <Link href="/dashboard/international">International career</Link>
          <Link href="/dashboard/messages" className="active">
            Messages
          </Link>
          <Link href="/dashboard/settings">Settings</Link>
          <Link href="/login">Log out</Link>
        </nav>
      </aside>

      <section className="content">
        <header className="page-header">
          <div>
            <p className="eyebrow">PLAYER MESSAGES</p>
            <h1>Your conversations</h1>
            <p className="subtitle">
              Connect securely with verified clubs, scouts and football
              professionals.
            </p>
          </div>

          <Link href="/dashboard" className="back-button">
            Back to dashboard
          </Link>
        </header>

        <div className="messages-layout">
          <section className="conversation-panel">
            <div className="conversation-header">
              <div>
                <p className="small-label">INBOX</p>
                <h2>Messages</h2>
              </div>
              <button className="new-message-button" type="button">
                +
              </button>
            </div>

            <input
              className="search-input"
              type="text"
              placeholder="Search conversations..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <div className="filter-tabs">
              <button className="selected-filter" type="button">
                All
              </button>
              <button type="button">Unread</button>
              <button type="button">Clubs</button>
              <button type="button">Scouts</button>
            </div>

            <div className="conversation-list">
              {filteredConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  type="button"
                  className={
                    selectedId === conversation.id
                      ? "conversation active-conversation"
                      : "conversation"
                  }
                  onClick={() => setSelectedId(conversation.id)}
                >
                  <span className="avatar">{conversation.initials}</span>

                  <span className="conversation-copy">
                    <span className="conversation-topline">
                      <strong>
                        {conversation.name}
                        {conversation.verified && (
                          <span className="verified">✓</span>
                        )}
                      </strong>
                      <small>{conversation.time}</small>
                    </span>

                    <span className="role">{conversation.role}</span>

                    <span className="conversation-preview">
                      {conversation.lastMessage}
                    </span>
                  </span>

                  {conversation.unread > 0 && (
                    <span className="unread-badge">
                      {conversation.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>

          <section className="chat-panel">
            <div className="chat-header">
              <div className="chat-person">
                <span className="avatar large-avatar">
                  {selectedConversation.initials}
                </span>

                <div>
                  <h2>
                    {selectedConversation.name}
                    {selectedConversation.verified && (
                      <span className="verified">✓</span>
                    )}
                  </h2>
                  <p>
                    <span className="online-dot" />
                    Online · {selectedConversation.role}
                  </p>
                </div>
              </div>

              <div className="chat-actions">
                <button type="button">View profile</button>
                <button type="button">•••</button>
              </div>
            </div>

            <div className="activity-banner">
              <span>👀</span>
              <div>
                <strong>Profile activity</strong>
                <p>This contact viewed your PlayerVision profile.</p>
              </div>
            </div>

            <div className="message-area">
              <div className="date-divider">
                <span>Today</span>
              </div>

              {(messages[selectedId] ?? []).map((chatMessage) => (
                <div
                  key={chatMessage.id}
                  className={
                    chatMessage.sender === "player"
                      ? "message-row player-row"
                      : "message-row"
                  }
                >
                  <div
                    className={
                      chatMessage.sender === "player"
                        ? "message-bubble player-message"
                        : "message-bubble contact-message"
                    }
                  >
                    <p>{chatMessage.text}</p>
                    <span>{chatMessage.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="composer">
              <button type="button" className="icon-button">
                📎
              </button>

              <input
                type="text"
                placeholder="Write a message..."
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    sendMessage();
                  }
                }}
              />

              <button
                type="button"
                className="send-button"
                onClick={sendMessage}
              >
                Send
              </button>
            </div>
          </section>

          <aside className="contact-panel">
            <span className="avatar contact-avatar">
              {selectedConversation.initials}
            </span>

            <h2>
              {selectedConversation.name}
              {selectedConversation.verified && (
                <span className="verified">✓</span>
              )}
            </h2>

            <p className="contact-role">{selectedConversation.role}</p>

            <div className="contact-info">
              <div>
                <span>Location</span>
                <strong>{selectedConversation.location}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong className="green-text">Verified professional</strong>
              </div>
            </div>

            <button type="button" className="profile-button">
              View profile
            </button>

            <div className="shared-section">
              <div className="section-heading">
                <h3>Shared media</h3>
                <span>2 items</span>
              </div>

              <div className="shared-item">
                <span className="shared-icon">▶</span>
                <div>
                  <strong>Best Highlights 2026</strong>
                  <p>YouTube video</p>
                </div>
              </div>

              <div className="shared-item">
                <span className="shared-icon">📄</span>
                <div>
                  <strong>Player profile</strong>
                  <p>PlayerVision profile</p>
                </div>
              </div>
            </div>

            <div className="safety-actions">
              <button type="button">Report contact</button>
              <button type="button" className="danger-button">
                Block contact
              </button>
            </div>
          </aside>
        </div>
      </section>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .messages-page {
          min-height: 100vh;
          display: flex;
          background:
            radial-gradient(circle at 30% 20%, rgba(0, 174, 255, 0.1), transparent 30%),
            radial-gradient(circle at 85% 10%, rgba(126, 72, 255, 0.13), transparent 32%),
            #080b18;
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
        }

        .sidebar {
          width: 220px;
          min-height: 100vh;
          padding: 24px 20px;
          background: rgba(5, 8, 18, 0.96);
          border-right: 1px solid #232740;
          position: fixed;
          left: 0;
          top: 0;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #ffffff;
          text-decoration: none;
          font-size: 16px;
          font-weight: 900;
          letter-spacing: 1px;
        }

        .brand-icon {
          display: grid;
          place-items: center;
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: linear-gradient(135deg, #2ba8ff, #8854f7);
          box-shadow: 0 8px 28px rgba(74, 111, 255, 0.35);
        }

        .navigation {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 48px;
        }

        .navigation a {
          padding: 12px 14px;
          border-radius: 9px;
          color: #aeb9d8;
          text-decoration: none;
          font-size: 14px;
          transition: 0.2s ease;
        }

        .navigation a:hover,
        .navigation .active {
          background: #1a1e36;
          color: #ffffff;
        }

        .content {
          width: calc(100% - 220px);
          margin-left: 220px;
          padding: 48px 40px;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 30px;
          margin-bottom: 34px;
        }

        .eyebrow,
        .small-label {
          margin: 0 0 10px;
          color: #57c1ff;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2.2px;
        }

        h1 {
          margin: 0;
          font-size: 34px;
          line-height: 1.2;
        }

        .subtitle {
          margin: 12px 0 0;
          color: #9caacf;
          font-size: 15px;
        }

        .back-button {
          padding: 14px 20px;
          color: #ffffff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          border: 1px solid #2a2e4b;
          border-radius: 12px;
          background: rgba(11, 13, 28, 0.55);
        }

        .messages-layout {
          display: grid;
          grid-template-columns: 330px minmax(420px, 1fr) 300px;
          height: calc(100vh - 180px);
          min-height: 650px;
          overflow: hidden;
          border: 1px solid #292d48;
          border-radius: 18px;
          background: #101426;
          box-shadow: 0 24px 80px rgba(0, 0, 0, 0.22);
        }

        .conversation-panel,
        .chat-panel,
        .contact-panel {
          min-height: 0;
        }

        .conversation-panel {
          border-right: 1px solid #292d48;
          background: #101426;
          overflow-y: auto;
        }

        .conversation-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px;
        }

        .conversation-header h2,
        .chat-header h2,
        .contact-panel h2 {
          margin: 0;
          font-size: 20px;
        }

        .new-message-button {
          width: 38px;
          height: 38px;
          border: none;
          border-radius: 10px;
          color: #ffffff;
          background: linear-gradient(135deg, #27abff, #8654f4);
          font-size: 22px;
          cursor: pointer;
        }

        .search-input {
          width: calc(100% - 48px);
          margin: 0 24px 16px;
          padding: 13px 14px;
          color: #ffffff;
          outline: none;
          border: 1px solid #2a2e48;
          border-radius: 10px;
          background: #0b0e1b;
        }

        .filter-tabs {
          display: flex;
          gap: 6px;
          padding: 0 24px 18px;
          overflow-x: auto;
        }

        .filter-tabs button {
          padding: 8px 11px;
          color: #8f9aba;
          border: 1px solid transparent;
          border-radius: 8px;
          background: transparent;
          cursor: pointer;
        }

        .filter-tabs .selected-filter {
          color: #ffffff;
          border-color: #303653;
          background: #1a1e35;
        }

        .conversation-list {
          padding-bottom: 20px;
        }

        .conversation {
          position: relative;
          display: flex;
          gap: 12px;
          width: 100%;
          padding: 17px 20px;
          text-align: left;
          color: #ffffff;
          border: none;
          border-top: 1px solid rgba(42, 46, 72, 0.65);
          background: transparent;
          cursor: pointer;
        }

        .conversation:hover,
        .active-conversation {
          background: #191d34;
        }

        .avatar {
          display: grid;
          place-items: center;
          flex: 0 0 auto;
          width: 44px;
          height: 44px;
          border-radius: 13px;
          background: linear-gradient(135deg, #2aaaff, #8655f4);
          font-weight: 800;
        }

        .conversation-copy {
          min-width: 0;
          flex: 1;
        }

        .conversation-topline {
          display: flex;
          justify-content: space-between;
          gap: 8px;
        }

        .conversation-topline strong {
          max-width: 175px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-size: 14px;
        }

        .conversation-topline small {
          color: #8792b2;
          font-size: 11px;
        }

        .verified {
          display: inline-grid;
          place-items: center;
          width: 16px;
          height: 16px;
          margin-left: 5px;
          border-radius: 50%;
          color: #ffffff;
          background: #2a9cff;
          font-size: 10px;
          vertical-align: middle;
        }

        .role {
          display: block;
          margin-top: 4px;
          color: #6fc2ff;
          font-size: 11px;
        }

        .conversation-preview {
          display: block;
          margin-top: 6px;
          color: #98a3c2;
          font-size: 12px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .unread-badge {
          position: absolute;
          right: 18px;
          bottom: 14px;
          display: grid;
          place-items: center;
          width: 21px;
          height: 21px;
          border-radius: 50%;
          background: #318dff;
          font-size: 11px;
          font-weight: 800;
        }

        .chat-panel {
          display: flex;
          flex-direction: column;
          background: #0d1121;
        }

        .chat-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 24px;
          border-bottom: 1px solid #292d48;
        }

        .chat-person {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .large-avatar {
          width: 48px;
          height: 48px;
        }

        .chat-person p {
          margin: 6px 0 0;
          color: #93a0c2;
          font-size: 12px;
        }

        .online-dot {
          display: inline-block;
          width: 7px;
          height: 7px;
          margin-right: 5px;
          border-radius: 50%;
          background: #35d287;
        }

        .chat-actions {
          display: flex;
          gap: 8px;
        }

        .chat-actions button {
          padding: 10px 12px;
          color: #c8d1ea;
          border: 1px solid #2b304b;
          border-radius: 9px;
          background: #15192c;
          cursor: pointer;
        }

        .activity-banner {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 16px 24px 0;
          padding: 13px 15px;
          border: 1px solid rgba(78, 142, 255, 0.28);
          border-radius: 12px;
          background: rgba(45, 106, 255, 0.08);
        }

        .activity-banner strong {
          font-size: 12px;
        }

        .activity-banner p {
          margin: 3px 0 0;
          color: #97a4c5;
          font-size: 11px;
        }

        .message-area {
          flex: 1;
          padding: 22px 24px;
          overflow-y: auto;
        }

        .date-divider {
          display: flex;
          justify-content: center;
          margin-bottom: 20px;
        }

        .date-divider span {
          padding: 5px 11px;
          color: #7f8baa;
          border-radius: 20px;
          background: #171b2f;
          font-size: 10px;
        }

        .message-row {
          display: flex;
          margin-bottom: 12px;
        }

        .player-row {
          justify-content: flex-end;
        }

        .message-bubble {
          max-width: 70%;
          padding: 13px 15px 9px;
          border-radius: 15px;
        }

        .contact-message {
          border: 1px solid #292f4d;
          border-bottom-left-radius: 5px;
          background: #191d31;
        }

        .player-message {
          border-bottom-right-radius: 5px;
          background: linear-gradient(135deg, #248ff0, #7252e9);
        }

        .message-bubble p {
          margin: 0;
          font-size: 13px;
          line-height: 1.55;
        }

        .message-bubble span {
          display: block;
          margin-top: 7px;
          color: rgba(255, 255, 255, 0.68);
          font-size: 10px;
          text-align: right;
        }

        .composer {
          display: flex;
          gap: 10px;
          padding: 17px 20px;
          border-top: 1px solid #292d48;
          background: #101426;
        }

        .composer input {
          flex: 1;
          padding: 13px 15px;
          color: #ffffff;
          outline: none;
          border: 1px solid #2b304b;
          border-radius: 10px;
          background: #0a0d19;
        }

        .icon-button,
        .send-button {
          border: none;
          border-radius: 10px;
          cursor: pointer;
        }

        .icon-button {
          width: 44px;
          background: #1a1f34;
        }

        .send-button {
          padding: 0 22px;
          color: #ffffff;
          background: linear-gradient(135deg, #25a8ff, #8454f4);
          font-weight: 800;
        }

        .contact-panel {
          padding: 28px 24px;
          text-align: center;
          border-left: 1px solid #292d48;
          background: #111528;
          overflow-y: auto;
        }

        .contact-avatar {
          width: 76px;
          height: 76px;
          margin: 0 auto 16px;
          border-radius: 20px;
          font-size: 20px;
        }

        .contact-role {
          margin: 8px 0 22px;
          color: #69c2ff;
          font-size: 12px;
        }

        .contact-info {
          display: grid;
          gap: 10px;
          text-align: left;
        }

        .contact-info div {
          padding: 13px;
          border: 1px solid #292e49;
          border-radius: 11px;
          background: #171b2e;
        }

        .contact-info span {
          display: block;
          color: #8490af;
          font-size: 10px;
        }

        .contact-info strong {
          display: block;
          margin-top: 5px;
          font-size: 12px;
        }

        .green-text {
          color: #40d391;
        }

        .profile-button {
          width: 100%;
          margin-top: 16px;
          padding: 13px;
          color: #ffffff;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #269fff, #8053ef);
          font-weight: 800;
          cursor: pointer;
        }

        .shared-section {
          margin-top: 28px;
          text-align: left;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .section-heading h3 {
          font-size: 14px;
        }

        .section-heading span {
          color: #7f8cac;
          font-size: 10px;
        }

        .shared-item {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-top: 10px;
          padding: 12px;
          border: 1px solid #292e49;
          border-radius: 10px;
          background: #171b2e;
        }

        .shared-icon {
          display: grid;
          place-items: center;
          width: 35px;
          height: 35px;
          border-radius: 9px;
          background: #222841;
        }

        .shared-item strong {
          font-size: 11px;
        }

        .shared-item p {
          margin: 4px 0 0;
          color: #8995b5;
          font-size: 10px;
        }

        .safety-actions {
          display: grid;
          gap: 8px;
          margin-top: 28px;
        }

        .safety-actions button {
          padding: 11px;
          color: #aab5d2;
          border: 1px solid #2b304b;
          border-radius: 9px;
          background: transparent;
          cursor: pointer;
        }

        .safety-actions .danger-button {
          color: #ff7589;
          border-color: rgba(255, 79, 109, 0.28);
        }

        @media (max-width: 1200px) {
          .messages-layout {
            grid-template-columns: 300px 1fr;
          }

          .contact-panel {
            display: none;
          }
        }

        @media (max-width: 850px) {
          .sidebar {
            display: none;
          }

          .content {
            width: 100%;
            margin-left: 0;
            padding: 25px 18px;
          }

          .page-header {
            align-items: flex-start;
          }

          .messages-layout {
            grid-template-columns: 1fr;
            height: auto;
          }

          .conversation-panel {
            max-height: 430px;
            border-right: none;
            border-bottom: 1px solid #292d48;
          }

          .chat-panel {
            min-height: 650px;
          }
        }

        @media (max-width: 560px) {
          .page-header {
            flex-direction: column;
          }

          h1 {
            font-size: 28px;
          }

          .chat-actions button:first-child {
            display: none;
          }

          .message-bubble {
            max-width: 88%;
          }
        }
      `}</style>
    </main>
  );
}
