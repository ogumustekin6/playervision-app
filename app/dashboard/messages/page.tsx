"use client";

import Link from "next/link";
import {
  FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type ConversationType = "club" | "scout" | "agent" | "support";
type FilterType = "all" | "unread" | ConversationType;

type Conversation = {
  id: number;
  name: string;
  role: string;
  type: ConversationType;
  initials: string;
  location: string;
  lastMessage: string;
  time: string;
  unread: number;
  verified: boolean;
  online: boolean;
  activity: string;
  activityIcon: string;
  accent: string;
};

type ChatMessage = {
  id: number;
  sender: "player" | "contact";
  text: string;
  time: string;
  seen?: boolean;
};

const conversations: Conversation[] = [
  {
    id: 1,
    name: "Feyenoord Academy",
    role: "Verified academy",
    type: "club",
    initials: "FA",
    location: "Rotterdam, Netherlands",
    lastMessage: "We would like to discuss your profile.",
    time: "10:45",
    unread: 2,
    verified: true,
    online: true,
    activity: "Viewed your profile",
    activityIcon: "👀",
    accent: "linear-gradient(135deg, #ef3b3b, #991b1b)",
  },
  {
    id: 2,
    name: "David Williams",
    role: "UEFA scout",
    type: "scout",
    initials: "DW",
    location: "London, United Kingdom",
    lastMessage: "Thank you for sending your match footage.",
    time: "Yesterday",
    unread: 0,
    verified: true,
    online: false,
    activity: "Watched your highlights",
    activityIcon: "🎥",
    accent: "linear-gradient(135deg, #2c9bff, #6649e8)",
  },
  {
    id: 3,
    name: "Elite Football Agency",
    role: "Verified agent",
    type: "agent",
    initials: "EF",
    location: "Amsterdam, Netherlands",
    lastMessage: "We may have an opportunity for you.",
    time: "Monday",
    unread: 1,
    verified: true,
    online: true,
    activity: "Saved your profile",
    activityIcon: "⭐",
    accent: "linear-gradient(135deg, #f3a11b, #a65d09)",
  },
  {
    id: 4,
    name: "PlayerVision Support",
    role: "Support team",
    type: "support",
    initials: "PV",
    location: "PlayerVision",
    lastMessage: "Welcome to PlayerVision.",
    time: "3 days",
    unread: 0,
    verified: false,
    online: true,
    activity: "Profile score increased",
    activityIcon: "📈",
    accent: "linear-gradient(135deg, #2aa8ff, #8754f5)",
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
      seen: true,
    },
  ],
  2: [
    {
      id: 1,
      sender: "contact",
      text: "Thank you for sending your latest match footage. Your movement and positioning looked interesting.",
      time: "Yesterday",
    },
    {
      id: 2,
      sender: "player",
      text: "Thank you. I can also send the full match recording.",
      time: "Yesterday",
      seen: true,
    },
  ],
  3: [
    {
      id: 1,
      sender: "contact",
      text: "We may have an interesting opportunity for you. Are you currently represented by an agent?",
      time: "Monday",
    },
  ],
  4: [
    {
      id: 1,
      sender: "contact",
      text: "Welcome to PlayerVision. Complete your profile to become more visible to verified clubs and scouts.",
      time: "3 days ago",
    },
  ],
};

const filters: { label: string; value: FilterType }[] = [
  { label: "All", value: "all" },
  { label: "Unread", value: "unread" },
  { label: "Clubs", value: "club" },
  { label: "Scouts", value: "scout" },
  { label: "Agents", value: "agent" },
];

export default function MessagesPage() {
  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<FilterType>("all");
  const [message, setMessage] = useState("");
  const [messages, setMessages] =
    useState<Record<number, ChatMessage[]>>(initialMessages);

  const messageAreaRef = useRef<HTMLDivElement | null>(null);

  const selectedConversation =
    conversations.find(
      (conversation) => conversation.id === selectedId
    ) ?? conversations[0];

  const filteredConversations = useMemo(() => {
    return conversations.filter((conversation) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        conversation.name.toLowerCase().includes(searchText) ||
        conversation.role.toLowerCase().includes(searchText);

      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "unread" &&
          conversation.unread > 0) ||
        conversation.type === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  useEffect(() => {
    const messageArea = messageAreaRef.current;

    if (!messageArea) return;

    messageArea.scrollTo({
      top: messageArea.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, selectedId]);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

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
      seen: false,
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
          <Link href="/dashboard/international">
            International career
          </Link>

          <Link
            href="/dashboard/messages"
            className="active"
          >
            Messages
            <span className="nav-badge">3</span>
          </Link>

          <Link href="/dashboard/settings">Settings</Link>
          <Link href="/login">Log out</Link>
        </nav>
      </aside>

      <section className="content">
        <header className="page-header">
          <div>
            <p className="eyebrow">PLAYER MESSAGES</p>
            <h1>Your football network</h1>
            <p className="subtitle">
              Connect securely with verified clubs, scouts,
              agents and football professionals.
            </p>
          </div>

          <Link href="/dashboard" className="back-button">
            ← Back to dashboard
          </Link>
        </header>

        <div className="messages-layout">
          <section className="conversation-panel">
            <div className="conversation-header">
              <div>
                <p className="small-label">INBOX</p>
                <h2>Messages</h2>
              </div>

              <button
                type="button"
                className="new-message-button"
                aria-label="Create new message"
              >
                +
              </button>
            </div>

            <div className="search-wrapper">
              <span>⌕</span>

              <input
                className="search-input"
                type="text"
                placeholder="Search conversations..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />
            </div>

            <div className="filter-tabs">
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  className={
                    activeFilter === filter.value
                      ? "selected-filter"
                      : ""
                  }
                  onClick={() =>
                    setActiveFilter(filter.value)
                  }
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="conversation-list">
              {filteredConversations.length === 0 ? (
                <div className="empty-state">
                  <span>💬</span>
                  <strong>No conversations found</strong>
                  <p>Try another search or filter.</p>
                </div>
              ) : (
                filteredConversations.map(
                  (conversation) => (
                    <button
                      key={conversation.id}
                      type="button"
                      className={
                        selectedId === conversation.id
                          ? "conversation active-conversation"
                          : "conversation"
                      }
                      onClick={() =>
                        setSelectedId(conversation.id)
                      }
                    >
                      <span
                        className="avatar"
                        style={{
                          background: conversation.accent,
                        }}
                      >
                        {conversation.initials}

                        {conversation.online && (
                          <span className="avatar-online" />
                        )}
                      </span>

                      <span className="conversation-copy">
                        <span className="conversation-topline">
                          <strong>
                            {conversation.name}

                            {conversation.verified && (
                              <span className="verified">
                                ✓
                              </span>
                            )}
                          </strong>

                          <small>{conversation.time}</small>
                        </span>

                        <span className="role">
                          {conversation.role}
                        </span>

                        <span className="activity-line">
                          <span>
                            {conversation.activityIcon}
                          </span>
                          {conversation.activity}
                        </span>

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
                  )
                )
              )}
            </div>
          </section>

          <section className="chat-panel">
            <div className="chat-header">
              <div className="chat-person">
                <span
                  className="avatar large-avatar"
                  style={{
                    background:
                      selectedConversation.accent,
                  }}
                >
                  {selectedConversation.initials}

                  {selectedConversation.online && (
                    <span className="avatar-online large-dot" />
                  )}
                </span>

                <div>
                  <h2>
                    {selectedConversation.name}

                    {selectedConversation.verified && (
                      <span className="verified">✓</span>
                    )}
                  </h2>

                  <p>
                    <span
                      className={
                        selectedConversation.online
                          ? "online-dot"
                          : "offline-dot"
                      }
                    />

                    {selectedConversation.online
                      ? "Active now"
                      : "Last seen yesterday"}

                    {" · "}
                    {selectedConversation.role}
                  </p>
                </div>
              </div>

              <div className="chat-actions">
                <button type="button">View profile</button>
                <button
                  type="button"
                  aria-label="More options"
                >
                  •••
                </button>
              </div>
            </div>

            <div className="activity-banner">
              <span className="activity-icon">
                {selectedConversation.activityIcon}
              </span>

              <div>
                <strong>
                  {selectedConversation.activity}
                </strong>
                <p>
                  Recent football activity connected to your
                  profile.
                </p>
              </div>
            </div>

            <div
              className="message-area"
              ref={messageAreaRef}
            >
              <div className="date-divider">
                <span>Today</span>
              </div>

              {(messages[selectedId] ?? []).map(
                (chatMessage) => (
                  <div
                    key={chatMessage.id}
                    className={
                      chatMessage.sender === "player"
                        ? "message-row player-row"
                        : "message-row"
                    }
                  >
                    {chatMessage.sender === "contact" && (
                      <span
                        className="message-avatar"
                        style={{
                          background:
                            selectedConversation.accent,
                        }}
                      >
                        {selectedConversation.initials}
                      </span>
                    )}

                    <div>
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

                      {chatMessage.sender === "player" &&
                        chatMessage.seen && (
                          <p className="seen-status">
                            Seen
                          </p>
                        )}
                    </div>
                  </div>
                )
              )}

              {selectedConversation.online && (
                <div className="typing-row">
                  <span
                    className="message-avatar"
                    style={{
                      background:
                        selectedConversation.accent,
                    }}
                  >
                    {selectedConversation.initials}
                  </span>

                  <div className="typing-bubble">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              )}
            </div>

            <form
              className="composer"
              onSubmit={sendMessage}
            >
              <button
                type="button"
                className="icon-button"
                aria-label="Add attachment"
              >
                📎
              </button>

              <button
                type="button"
                className="icon-button"
                aria-label="Add video"
              >
                🎥
              </button>

              <input
                type="text"
                placeholder="Write a message..."
                value={message}
                onChange={(event) =>
                  setMessage(event.target.value)
                }
              />

              <button
                type="submit"
                className="send-button"
              >
                Send
              </button>
            </form>
          </section>

          <aside className="contact-panel">
            <span
              className="avatar contact-avatar"
              style={{
                background: selectedConversation.accent,
              }}
            >
              {selectedConversation.initials}

              {selectedConversation.online && (
                <span className="avatar-online contact-dot" />
              )}
            </span>

            <h2>
              {selectedConversation.name}

              {selectedConversation.verified && (
                <span className="verified">✓</span>
              )}
            </h2>

            <p className="contact-role">
              {selectedConversation.role}
            </p>

            <div className="verification-pill">
              <span>✓</span>
              Verified football professional
            </div>

            <div className="contact-info">
              <div>
                <span>Location</span>
                <strong>
                  {selectedConversation.location}
                </strong>
              </div>

              <div>
                <span>Status</span>
                <strong
                  className={
                    selectedConversation.online
                      ? "green-text"
                      : ""
                  }
                >
                  {selectedConversation.online
                    ? "Active now"
                    : "Currently offline"}
                </strong>
              </div>
            </div>

            <button
              type="button"
              className="profile-button"
            >
              View profile
            </button>

            <div className="profile-metrics">
              <div>
                <strong>92%</strong>
                <span>Profile score</span>
              </div>

              <div>
                <strong>12</strong>
                <span>Profile views</span>
              </div>

              <div>
                <strong>4</strong>
                <span>Shared items</span>
              </div>
            </div>

            <div className="shared-section">
              <div className="section-heading">
                <h3>Shared media</h3>
                <span>View all</span>
              </div>

              <div className="shared-grid">
                <button
                  type="button"
                  className="media-card"
                >
                  <span className="media-preview video-preview">
                    ▶
                  </span>
                  <strong>Best Highlights</strong>
                  <small>Video · 04:28</small>
                </button>

                <button
                  type="button"
                  className="media-card"
                >
                  <span className="media-preview report-preview">
                    📄
                  </span>
                  <strong>Player profile</strong>
                  <small>PDF document</small>
                </button>
              </div>
            </div>

            <div className="safety-actions">
              <button type="button">
                Report contact
              </button>

              <button
                type="button"
                className="danger-button"
              >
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
          color: #ffffff;
          background:
            radial-gradient(
              circle at 24% 12%,
              rgba(0, 170, 255, 0.1),
              transparent 28%
            ),
            radial-gradient(
              circle at 85% 8%,
              rgba(126, 72, 255, 0.13),
              transparent 30%
            ),
            #080b18;
          font-family: Arial, Helvetica, sans-serif;
        }

        .sidebar {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 20;
          width: 220px;
          min-height: 100vh;
          padding: 24px 20px;
          border-right: 1px solid #232740;
          background: rgba(5, 8, 18, 0.97);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #ffffff;
          font-size: 16px;
          font-weight: 900;
          letter-spacing: 1px;
          text-decoration: none;
        }

        .brand-icon {
          display: grid;
          width: 34px;
          height: 34px;
          place-items: center;
          border-radius: 10px;
          background: linear-gradient(
            135deg,
            #2ba8ff,
            #8854f7
          );
          box-shadow: 0 8px 28px
            rgba(74, 111, 255, 0.35);
        }

        .navigation {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 48px;
        }

        .navigation a {
          position: relative;
          padding: 12px 14px;
          color: #aeb9d8;
          border-radius: 9px;
          font-size: 14px;
          text-decoration: none;
          transition: 0.2s ease;
        }

        .navigation a:hover,
        .navigation .active {
          color: #ffffff;
          background: #1a1e36;
        }

        .nav-badge {
          position: absolute;
          top: 50%;
          right: 12px;
          display: grid;
          width: 20px;
          height: 20px;
          place-items: center;
          transform: translateY(-50%);
          border-radius: 50%;
          background: #318dff;
          font-size: 10px;
          font-weight: 800;
        }

        .content {
          width: calc(100% - 220px);
          margin-left: 220px;
          padding: 44px 36px;
        }

        .page-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 30px;
          margin-bottom: 30px;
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
          padding: 13px 18px;
          color: #ffffff;
          border: 1px solid #303653;
          border-radius: 11px;
          background: #15192c;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          transition: 0.2s ease;
        }

        .back-button:hover {
          border-color: #508cff;
          transform: translateY(-1px);
        }

        .messages-layout {
          display: grid;
          grid-template-columns:
            330px minmax(420px, 1fr) 300px;
          height: calc(100vh - 170px);
          min-height: 650px;
          overflow: hidden;
          border: 1px solid #292d48;
          border-radius: 18px;
          background: #101426;
          box-shadow: 0 24px 80px
            rgba(0, 0, 0, 0.24);
        }

        .conversation-panel,
        .chat-panel,
        .contact-panel {
          min-height: 0;
        }

        .conversation-panel {
          overflow-y: auto;
          overflow-x: hidden;
          border-right: 1px solid #292d48;
          background: #101426;
        }

        .conversation-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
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
          color: #ffffff;
          border: none;
          border-radius: 10px;
          background: linear-gradient(
            135deg,
            #27abff,
            #8654f4
          );
          box-shadow: 0 8px 20px
            rgba(67, 109, 255, 0.25);
          font-size: 22px;
          cursor: pointer;
        }

        .search-wrapper {
          position: relative;
          margin: 0 24px 16px;
        }

        .search-wrapper span {
          position: absolute;
          top: 50%;
          left: 13px;
          color: #7683a5;
          transform: translateY(-50%);
        }

        .search-input {
          width: 100%;
          padding: 13px 14px 13px 38px;
          color: #ffffff;
          outline: none;
          border: 1px solid #2a2e48;
          border-radius: 10px;
          background: #0b0e1b;
        }

        .search-input:focus {
          border-color: #4a87f8;
        }

        .filter-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding: 0 24px 18px;
          overflow: hidden;
        }

        .filter-tabs button {
          flex: 0 0 auto;
          padding: 7px 10px;
          color: #8f9aba;
          border: 1px solid transparent;
          border-radius: 8px;
          background: transparent;
          font-size: 11px;
          cursor: pointer;
          transition: 0.2s ease;
        }

        .filter-tabs button:hover,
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
          color: #ffffff;
          text-align: left;
          border: none;
          border-top: 1px solid
            rgba(42, 46, 72, 0.65);
          background: transparent;
          cursor: pointer;
          transition: 0.2s ease;
        }

        .conversation:hover {
          background: #161a2e;
        }

        .active-conversation {
          background:
            linear-gradient(
              90deg,
              rgba(51, 119, 255, 0.13),
              transparent
            ),
            #191d34;
          box-shadow: inset 3px 0 0 #3c8fff;
        }

        .avatar {
          position: relative;
          display: grid;
          flex: 0 0 auto;
          width: 44px;
          height: 44px;
          place-items: center;
          border-radius: 13px;
          font-weight: 800;
          box-shadow: 0 7px 18px
            rgba(0, 0, 0, 0.22);
        }

        .avatar-online {
          position: absolute;
          right: -2px;
          bottom: -2px;
          width: 12px;
          height: 12px;
          border: 2px solid #101426;
          border-radius: 50%;
          background: #37d68d;
          animation: pulse 2s infinite;
        }

        .large-dot {
          width: 13px;
          height: 13px;
          border-color: #0d1121;
        }

        .contact-dot {
          width: 15px;
          height: 15px;
          border-color: #111528;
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
          max-width: 185px;
          overflow: hidden;
          font-size: 14px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .conversation-topline small {
          color: #8792b2;
          font-size: 10px;
        }

        .verified {
          display: inline-grid;
          width: 16px;
          height: 16px;
          margin-left: 5px;
          place-items: center;
          color: #ffffff;
          border-radius: 50%;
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

        .activity-line {
          display: flex;
          gap: 5px;
          margin-top: 8px;
          color: #d1d7eb;
          font-size: 11px;
        }

        .conversation-preview {
          display: block;
          margin-top: 6px;
          overflow: hidden;
          color: #8e99b8;
          font-size: 11px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .unread-badge {
          position: absolute;
          right: 18px;
          bottom: 15px;
          display: grid;
          width: 21px;
          height: 21px;
          place-items: center;
          border-radius: 50%;
          background: #318dff;
          font-size: 10px;
          font-weight: 800;
        }

        .empty-state {
          display: grid;
          padding: 52px 24px;
          place-items: center;
          color: #8e99b8;
          text-align: center;
        }

        .empty-state span {
          margin-bottom: 12px;
          font-size: 26px;
        }

        .empty-state strong {
          color: #ffffff;
          font-size: 13px;
        }

        .empty-state p {
          margin: 6px 0 0;
          font-size: 11px;
        }

        .chat-panel {
          display: flex;
          flex-direction: column;
          background: #0d1121;
        }

        .chat-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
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

        .online-dot,
        .offline-dot {
          display: inline-block;
          width: 7px;
          height: 7px;
          margin-right: 5px;
          border-radius: 50%;
        }

        .online-dot {
          background: #35d287;
        }

        .offline-dot {
          background: #6e7896;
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
          transition: 0.2s ease;
        }

        .chat-actions button:hover {
          color: #ffffff;
          border-color: #4b81df;
        }

        .activity-banner {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 16px 24px 0;
          padding: 13px 15px;
          border: 1px solid
            rgba(78, 142, 255, 0.28);
          border-radius: 12px;
          background: linear-gradient(
            90deg,
            rgba(45, 106, 255, 0.12),
            rgba(104, 72, 255, 0.07)
          );
        }

        .activity-icon {
          display: grid;
          width: 34px;
          height: 34px;
          place-items: center;
          border-radius: 9px;
          background: rgba(65, 129, 255, 0.15);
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
          scroll-behavior: smooth;
        }

        .date-divider {
          display: flex;
          justify-content: center;
          margin-bottom: 22px;
        }

        .date-divider span {
          padding: 5px 11px;
          color: #7f8baa;
          border-radius: 20px;
          background: #171b2f;
          font-size: 10px;
        }

        .message-row,
        .typing-row {
          display: flex;
          align-items: flex-end;
          gap: 9px;
          margin-bottom: 14px;
        }

        .player-row {
          justify-content: flex-end;
        }

        .message-avatar {
          display: grid;
          flex: 0 0 auto;
          width: 30px;
          height: 30px;
          place-items: center;
          border-radius: 9px;
          font-size: 9px;
          font-weight: 800;
        }

        .message-bubble {
          max-width: 520px;
          padding: 13px 15px 9px;
          border-radius: 15px;
          box-shadow: 0 9px 25px
            rgba(0, 0, 0, 0.13);
        }

        .contact-message {
          border: 1px solid #292f4d;
          border-bottom-left-radius: 5px;
          background: #191d31;
        }

        .player-message {
          border-bottom-right-radius: 5px;
          background: linear-gradient(
            135deg,
            #248ff0,
            #7252e9
          );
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

        .seen-status {
          margin: 5px 4px 0 0;
          color: #7f8baa;
          font-size: 9px;
          text-align: right;
        }

        .typing-bubble {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 12px 15px;
          border: 1px solid #292f4d;
          border-radius: 15px 15px 15px 5px;
          background: #191d31;
        }

        .typing-bubble span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #8090ba;
          animation: typing 1.2s infinite
            ease-in-out;
        }

        .typing-bubble span:nth-child(2) {
          animation-delay: 0.15s;
        }

        .typing-bubble span:nth-child(3) {
          animation-delay: 0.3s;
        }

        .composer {
          display: flex;
          gap: 10px;
          padding: 17px 20px;
          border-top: 1px solid #292d48;
          background: #101426;
        }

        .composer input {
          min-width: 0;
          flex: 1;
          padding: 13px 15px;
          color: #ffffff;
          outline: none;
          border: 1px solid #2b304b;
          border-radius: 10px;
          background: #0a0d19;
        }

        .composer input:focus {
          border-color: #4a87f8;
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
          background: linear-gradient(
            135deg,
            #25a8ff,
            #8454f4
          );
          font-weight: 800;
          box-shadow: 0 8px 20px
            rgba(72, 105, 255, 0.22);
        }

        .contact-panel {
          padding: 28px 24px;
          overflow-y: auto;
          text-align: center;
          border-left: 1px solid #292d48;
          background: #111528;
        }

        .contact-avatar {
          width: 76px;
          height: 76px;
          margin: 0 auto 16px;
          border-radius: 20px;
          font-size: 20px;
        }

        .contact-role {
          margin: 8px 0 15px;
          color: #69c2ff;
          font-size: 12px;
        }

        .verification-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          margin-bottom: 20px;
          padding: 8px 10px;
          color: #a9d7ff;
          border: 1px solid
            rgba(54, 147, 255, 0.25);
          border-radius: 20px;
          background: rgba(49, 141, 255, 0.08);
          font-size: 10px;
        }

        .verification-pill span {
          display: grid;
          width: 16px;
          height: 16px;
          place-items: center;
          border-radius: 50%;
          background: #2a9cff;
          color: #ffffff;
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
          background: linear-gradient(
            135deg,
            #269fff,
            #8053ef
          );
          font-weight: 800;
          cursor: pointer;
        }

        .profile-metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          margin-top: 16px;
        }

        .profile-metrics div {
          padding: 12px 6px;
          border: 1px solid #292e49;
          border-radius: 10px;
          background: #171b2e;
        }

        .profile-metrics strong,
        .profile-metrics span {
          display: block;
        }

        .profile-metrics strong {
          font-size: 15px;
        }

        .profile-metrics span {
          margin-top: 5px;
          color: #8995b5;
          font-size: 8px;
        }

        .shared-section {
          margin-top: 26px;
          text-align: left;
        }

        .section-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .section-heading h3 {
          font-size: 14px;
        }

        .section-heading span {
          color: #6fa8ff;
          font-size: 10px;
          cursor: pointer;
        }

        .shared-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 9px;
          margin-top: 10px;
        }

        .media-card {
          padding: 0 0 10px;
          overflow: hidden;
          color: #ffffff;
          text-align: left;
          border: 1px solid #292e49;
          border-radius: 10px;
          background: #171b2e;
          cursor: pointer;
        }

        .media-preview {
          display: grid;
          width: 100%;
          height: 68px;
          margin-bottom: 9px;
          place-items: center;
          font-size: 20px;
        }

        .video-preview {
          background:
            linear-gradient(
              rgba(12, 16, 34, 0.25),
              rgba(12, 16, 34, 0.75)
            ),
            linear-gradient(
              135deg,
              #265b9b,
              #2d204f
            );
        }

        .report-preview {
          background: linear-gradient(
            135deg,
            #233154,
            #13182a
          );
        }

        .media-card strong,
        .media-card small {
          display: block;
          padding: 0 9px;
        }

        .media-card strong {
          overflow: hidden;
          font-size: 10px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .media-card small {
          margin-top: 4px;
          color: #8995b5;
          font-size: 8px;
        }

        .safety-actions {
          display: grid;
          gap: 8px;
          margin-top: 26px;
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

        @keyframes pulse {
          0%,
          100% {
            box-shadow: 0 0 0 0
              rgba(55, 214, 141, 0.35);
          }

          50% {
            box-shadow: 0 0 0 5px
              rgba(55, 214, 141, 0);
          }
        }

        @keyframes typing {
          0%,
          60%,
          100% {
            transform: translateY(0);
            opacity: 0.5;
          }

          30% {
            transform: translateY(-4px);
            opacity: 1;
          }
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

          .chat-actions button:first-child,
          .composer .icon-button:nth-child(2) {
            display: none;
          }

          .message-bubble {
            max-width: 88%;
          }

          .composer {
            gap: 7px;
            padding: 13px;
          }

          .send-button {
            padding: 0 15px;
          }
        }
      `}</style>
    </main>
  );
}
