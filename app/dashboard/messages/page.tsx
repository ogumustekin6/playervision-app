"use client";

import Link from "next/link";
import {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../../../lib/supabase";

type FilterType = "all" | "unread";

type ConversationRow = {
  id: string;
  title: string | null;
  type: string | null;
  created_at: string;
  updated_at: string;
};

type MembershipRow = {
  conversation_id: string;
  conversations: ConversationRow | ConversationRow[] | null;
};

type MessageRow = {
  id: string;
  conversation_id: string;
  sender_id: string;
  message: string;
  created_at: string;
  is_read: boolean;
};

type ConversationView = {
  id: string;
  title: string;
  type: string;
  initials: string;
  lastMessage: string;
  updatedAt: string;
  unread: number;
};

function getInitials(title: string) {
  return title
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

function formatConversationTime(dateValue: string) {
  const date = new Date(dateValue);
  const now = new Date();

  const sameDay =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  if (sameDay) {
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  const difference = now.getTime() - date.getTime();
  const days = Math.floor(difference / 86_400_000);

  if (days === 1) return "Yesterday";
  if (days < 7) {
    return date.toLocaleDateString([], { weekday: "short" });
  }

  return date.toLocaleDateString([], {
    day: "2-digit",
    month: "2-digit",
  });
}

function formatMessageTime(dateValue: string) {
  return new Date(dateValue).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getConversationFromMembership(
  membership: MembershipRow
): ConversationRow | null {
  if (!membership.conversations) return null;

  if (Array.isArray(membership.conversations)) {
    return membership.conversations[0] ?? null;
  }

  return membership.conversations;
}

export default function MessagesPage() {
  const [user, setUser] = useState<User | null>(null);
  const [conversations, setConversations] = useState<
    ConversationView[]
  >([]);
  const [selectedConversationId, setSelectedConversationId] =
    useState<string | null>(null);
  const [messages, setMessages] = useState<MessageRow[]>([]);
  const [messageText, setMessageText] = useState("");
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<FilterType>("all");

  const [loadingAccount, setLoadingAccount] = useState(true);
  const [loadingConversations, setLoadingConversations] =
    useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const messageAreaRef = useRef<HTMLDivElement | null>(null);

  const selectedConversation =
    conversations.find(
      (conversation) =>
        conversation.id === selectedConversationId
    ) ?? null;

  const filteredConversations = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return conversations.filter((conversation) => {
      const matchesSearch =
        !searchText ||
        conversation.title.toLowerCase().includes(searchText) ||
        conversation.lastMessage
          .toLowerCase()
          .includes(searchText);

      const matchesFilter =
        activeFilter === "all" || conversation.unread > 0;

      return matchesSearch && matchesFilter;
    });
  }, [activeFilter, conversations, search]);

  const scrollToLatestMessage = useCallback(() => {
    requestAnimationFrame(() => {
      const messageArea = messageAreaRef.current;

      if (!messageArea) return;

      messageArea.scrollTo({
        top: messageArea.scrollHeight,
        behavior: "smooth",
      });
    });
  }, []);

  const loadMessages = useCallback(
    async (conversationId: string) => {
      setLoadingMessages(true);
      setErrorMessage("");

      const { data, error } = await supabase
        .from("messages")
        .select(
          "id, conversation_id, sender_id, message, created_at, is_read"
        )
        .eq("conversation_id", conversationId)
        .order("created_at", { ascending: true });

      if (error) {
        console.error("Unable to load messages:", error);
        setErrorMessage(
          "The messages could not be loaded. Please try again."
        );
        setMessages([]);
        setLoadingMessages(false);
        return;
      }

      setMessages((data ?? []) as MessageRow[]);
      setLoadingMessages(false);
      scrollToLatestMessage();
    },
    [scrollToLatestMessage]
  );

  const loadConversations = useCallback(
    async (currentUser: User) => {
      setLoadingConversations(true);
      setErrorMessage("");

      const { data: membershipData, error: membershipError } =
        await supabase
          .from("conversation_members")
          .select(
            `
              conversation_id,
              conversations (
                id,
                title,
                type,
                created_at,
                updated_at
              )
            `
          )
          .eq("user_id", currentUser.id);

      if (membershipError) {
        console.error(
          "Unable to load conversations:",
          membershipError
        );
        setErrorMessage(
          "Your conversations could not be loaded."
        );
        setConversations([]);
        setLoadingConversations(false);
        return;
      }

      const memberships =
        (membershipData ?? []) as unknown as MembershipRow[];

      const conversationRows = memberships
        .map(getConversationFromMembership)
        .filter(
          (conversation): conversation is ConversationRow =>
            conversation !== null
        );

      const conversationViews = await Promise.all(
        conversationRows.map(async (conversation) => {
          const { data: latestMessages } = await supabase
            .from("messages")
            .select(
              "id, conversation_id, sender_id, message, created_at, is_read"
            )
            .eq("conversation_id", conversation.id)
            .order("created_at", { ascending: false })
            .limit(1);

          const latestMessage =
            (latestMessages?.[0] as MessageRow | undefined) ??
            null;

          const title =
            conversation.title?.trim() ||
            "Football conversation";

          return {
            id: conversation.id,
            title,
            type: conversation.type || "private",
            initials: getInitials(title) || "PV",
            lastMessage:
              latestMessage?.message || "No messages yet",
            updatedAt:
              latestMessage?.created_at ||
              conversation.updated_at ||
              conversation.created_at,
            unread:
              latestMessage &&
              latestMessage.sender_id !== currentUser.id &&
              !latestMessage.is_read
                ? 1
                : 0,
          };
        })
      );

      conversationViews.sort(
        (first, second) =>
          new Date(second.updatedAt).getTime() -
          new Date(first.updatedAt).getTime()
      );

      setConversations(conversationViews);

      setSelectedConversationId((currentId) => {
        const stillExists = conversationViews.some(
          (conversation) => conversation.id === currentId
        );

        if (stillExists) return currentId;

        return conversationViews[0]?.id ?? null;
      });

      setLoadingConversations(false);
    },
    []
  );

  useEffect(() => {
    let mounted = true;

    async function loadAccount() {
      const {
        data: { user: currentUser },
        error,
      } = await supabase.auth.getUser();

      if (!mounted) return;

      if (error) {
        console.error("Unable to load account:", error);
        setErrorMessage(
          "Your account could not be verified. Please log in again."
        );
      }

      setUser(currentUser ?? null);
      setLoadingAccount(false);

      if (currentUser) {
        await loadConversations(currentUser);
      } else {
        setLoadingConversations(false);
      }
    }

    loadAccount();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;

      setUser(nextUser);

      if (nextUser) {
        loadConversations(nextUser);
      } else {
        setConversations([]);
        setSelectedConversationId(null);
        setMessages([]);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadConversations]);

  useEffect(() => {
    if (!selectedConversationId) {
      setMessages([]);
      return;
    }

    loadMessages(selectedConversationId);

    const channel = supabase
      .channel(
        `conversation-${selectedConversationId}-${Date.now()}`
      )
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${selectedConversationId}`,
        },
        (payload) => {
          const newMessage = payload.new as MessageRow;

          setMessages((currentMessages) => {
            const alreadyExists = currentMessages.some(
              (message) => message.id === newMessage.id
            );

            if (alreadyExists) return currentMessages;

            return [...currentMessages, newMessage];
          });

          setConversations((currentConversations) =>
            currentConversations
              .map((conversation) =>
                conversation.id === newMessage.conversation_id
                  ? {
                      ...conversation,
                      lastMessage: newMessage.message,
                      updatedAt: newMessage.created_at,
                      unread:
                        newMessage.sender_id !== user?.id ? 1 : 0,
                    }
                  : conversation
              )
              .sort(
                (first, second) =>
                  new Date(second.updatedAt).getTime() -
                  new Date(first.updatedAt).getTime()
              )
          );

          scrollToLatestMessage();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [
    loadMessages,
    scrollToLatestMessage,
    selectedConversationId,
    user?.id,
  ]);

  useEffect(() => {
    scrollToLatestMessage();
  }, [messages, scrollToLatestMessage]);

  async function sendMessage(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const cleanMessage = messageText.trim();

    if (
      !cleanMessage ||
      !selectedConversationId ||
      !user ||
      sending
    ) {
      return;
    }

    setSending(true);
    setErrorMessage("");

    const { data, error } = await supabase
      .from("messages")
      .insert({
        conversation_id: selectedConversationId,
        sender_id: user.id,
        message: cleanMessage,
        is_read: false,
      })
      .select(
        "id, conversation_id, sender_id, message, created_at, is_read"
      )
      .single();

    if (error) {
      console.error("Unable to send message:", error);
      setErrorMessage(
        "Your message could not be sent. Please try again."
      );
      setSending(false);
      return;
    }

    const insertedMessage = data as MessageRow;

    setMessages((currentMessages) => {
      const alreadyExists = currentMessages.some(
        (message) => message.id === insertedMessage.id
      );

      if (alreadyExists) return currentMessages;

      return [...currentMessages, insertedMessage];
    });

    setConversations((currentConversations) =>
      currentConversations
        .map((conversation) =>
          conversation.id === selectedConversationId
            ? {
                ...conversation,
                lastMessage: insertedMessage.message,
                updatedAt: insertedMessage.created_at,
                unread: 0,
              }
            : conversation
        )
        .sort(
          (first, second) =>
            new Date(second.updatedAt).getTime() -
            new Date(first.updatedAt).getTime()
        )
    );

    setMessageText("");
    setSending(false);
    scrollToLatestMessage();
  }

  function selectConversation(conversationId: string) {
    setSelectedConversationId(conversationId);

    setConversations((currentConversations) =>
      currentConversations.map((conversation) =>
        conversation.id === conversationId
          ? { ...conversation, unread: 0 }
          : conversation
      )
    );
  }

  async function logOut() {
    await supabase.auth.signOut();
    window.location.href = "/login";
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
          </Link>
          <Link href="/dashboard/settings">Settings</Link>
          <button
            type="button"
            className="logout-link"
            onClick={logOut}
          >
            Log out
          </button>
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

        {errorMessage && (
          <div className="error-banner">{errorMessage}</div>
        )}

        {loadingAccount ? (
          <div className="page-state">
            <span className="loader" />
            <h2>Loading your account</h2>
            <p>Please wait a moment.</p>
          </div>
        ) : !user ? (
          <div className="page-state">
            <div className="state-icon">🔒</div>
            <h2>Please log in</h2>
            <p>
              You must be logged in to view your conversations.
            </p>
            <Link href="/login" className="primary-link">
              Go to login
            </Link>
          </div>
        ) : (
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
                  title="New conversations will start from a player, scout or club profile."
                  aria-label="Start new conversation"
                >
                  +
                </button>
              </div>

              <div className="search-wrapper">
                <span>⌕</span>
                <input
                  type="search"
                  className="search-input"
                  placeholder="Search conversations..."
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                />
              </div>

              <div className="filter-tabs">
                <button
                  type="button"
                  className={
                    activeFilter === "all"
                      ? "selected-filter"
                      : ""
                  }
                  onClick={() => setActiveFilter("all")}
                >
                  All
                </button>

                <button
                  type="button"
                  className={
                    activeFilter === "unread"
                      ? "selected-filter"
                      : ""
                  }
                  onClick={() => setActiveFilter("unread")}
                >
                  Unread
                </button>
              </div>

              <div className="conversation-list">
                {loadingConversations ? (
                  <div className="panel-state">
                    <span className="loader small-loader" />
                    <p>Loading conversations...</p>
                  </div>
                ) : filteredConversations.length === 0 ? (
                  <div className="empty-inbox">
                    <div className="state-icon">💬</div>
                    <strong>
                      {conversations.length === 0
                        ? "No conversations yet"
                        : "No conversations found"}
                    </strong>
                    <p>
                      {conversations.length === 0
                        ? "When a club or scout contacts you, the conversation will appear here."
                        : "Try another search or filter."}
                    </p>
                  </div>
                ) : (
                  filteredConversations.map((conversation) => (
                    <button
                      key={conversation.id}
                      type="button"
                      className={
                        selectedConversationId ===
                        conversation.id
                          ? "conversation active-conversation"
                          : "conversation"
                      }
                      onClick={() =>
                        selectConversation(conversation.id)
                      }
                    >
                      <span className="avatar">
                        {conversation.initials}
                      </span>

                      <span className="conversation-copy">
                        <span className="conversation-topline">
                          <strong>
                            {conversation.title}
                          </strong>
                          <small>
                            {formatConversationTime(
                              conversation.updatedAt
                            )}
                          </small>
                        </span>

                        <span className="role">
                          {conversation.type === "private"
                            ? "Private conversation"
                            : conversation.type}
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
                  ))
                )}
              </div>
            </section>

            <section className="chat-panel">
              {!selectedConversation ? (
                <div className="empty-chat">
                  <div className="empty-chat-illustration">
                    ⚽
                  </div>
                  <h2>Select a conversation</h2>
                  <p>
                    Choose a conversation from your inbox to
                    view and send messages.
                  </p>
                </div>
              ) : (
                <>
                  <div className="chat-header">
                    <div className="chat-person">
                      <span className="avatar large-avatar">
                        {selectedConversation.initials}
                      </span>

                      <div>
                        <h2>{selectedConversation.title}</h2>
                        <p>
                          <span className="online-dot" />
                          Secure PlayerVision conversation
                        </p>
                      </div>
                    </div>

                    <div className="chat-actions">
                      <button type="button">
                        View profile
                      </button>
                      <button
                        type="button"
                        aria-label="More options"
                      >
                        •••
                      </button>
                    </div>
                  </div>

                  <div className="security-banner">
                    <span>✓</span>
                    <div>
                      <strong>Secure conversation</strong>
                      <p>
                        Only members of this conversation can
                        read these messages.
                      </p>
                    </div>
                  </div>

                  <div
                    className="message-area"
                    ref={messageAreaRef}
                  >
                    {loadingMessages ? (
                      <div className="panel-state message-loader">
                        <span className="loader small-loader" />
                        <p>Loading messages...</p>
                      </div>
                    ) : messages.length === 0 ? (
                      <div className="no-messages">
                        <div className="state-icon">👋</div>
                        <h3>Start the conversation</h3>
                        <p>
                          Send the first message in this
                          conversation.
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="date-divider">
                          <span>Conversation</span>
                        </div>

                        {messages.map((chatMessage) => {
                          const isOwnMessage =
                            chatMessage.sender_id === user.id;

                          return (
                            <div
                              key={chatMessage.id}
                              className={
                                isOwnMessage
                                  ? "message-row player-row"
                                  : "message-row"
                              }
                            >
                              {!isOwnMessage && (
                                <span className="message-avatar">
                                  {selectedConversation.initials}
                                </span>
                              )}

                              <div>
                                <div
                                  className={
                                    isOwnMessage
                                      ? "message-bubble player-message"
                                      : "message-bubble contact-message"
                                  }
                                >
                                  <p>{chatMessage.message}</p>
                                  <span>
                                    {formatMessageTime(
                                      chatMessage.created_at
                                    )}
                                  </span>
                                </div>

                                {isOwnMessage && (
                                  <p className="seen-status">
                                    {chatMessage.is_read
                                      ? "Seen"
                                      : "Sent"}
                                  </p>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </>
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
                      title="Attachments will be added later"
                    >
                      📎
                    </button>

                    <input
                      type="text"
                      placeholder="Write a message..."
                      value={messageText}
                      maxLength={2000}
                      disabled={sending}
                      onChange={(event) =>
                        setMessageText(event.target.value)
                      }
                    />

                    <button
                      type="submit"
                      className="send-button"
                      disabled={
                        sending || !messageText.trim()
                      }
                    >
                      {sending ? "Sending..." : "Send"}
                    </button>
                  </form>
                </>
              )}
            </section>

            <aside className="contact-panel">
              {selectedConversation ? (
                <>
                  <span className="avatar contact-avatar">
                    {selectedConversation.initials}
                  </span>

                  <h2>{selectedConversation.title}</h2>

                  <p className="contact-role">
                    PlayerVision contact
                  </p>

                  <div className="verification-pill">
                    <span>✓</span>
                    Secure conversation
                  </div>

                  <div className="contact-info">
                    <div>
                      <span>Conversation type</span>
                      <strong>
                        {selectedConversation.type}
                      </strong>
                    </div>

                    <div>
                      <span>Privacy</span>
                      <strong className="green-text">
                        Members only
                      </strong>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="profile-button"
                  >
                    View profile
                  </button>

                  <div className="shared-section">
                    <h3>Shared media</h3>

                    <div className="empty-media">
                      <span>📂</span>
                      <p>No shared files yet.</p>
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
                </>
              ) : (
                <div className="contact-empty">
                  <span>👤</span>
                  <p>
                    Contact details will appear after selecting
                    a conversation.
                  </p>
                </div>
              )}
            </aside>
          </div>
        )}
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
          inset: 0 auto 0 0;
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

        .navigation a,
        .logout-link {
          width: 100%;
          padding: 12px 14px;
          color: #aeb9d8;
          border: 0;
          border-radius: 9px;
          background: transparent;
          font-family: inherit;
          font-size: 14px;
          text-align: left;
          text-decoration: none;
          cursor: pointer;
          transition: 0.2s ease;
        }

        .navigation a:hover,
        .navigation .active,
        .logout-link:hover {
          color: #ffffff;
          background: #1a1e36;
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
        }

        .subtitle {
          margin: 12px 0 0;
          color: #9caacf;
          font-size: 15px;
        }

        .back-button,
        .primary-link {
          padding: 13px 18px;
          color: #ffffff;
          border: 1px solid #303653;
          border-radius: 11px;
          background: #15192c;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
        }

        .error-banner {
          margin-bottom: 16px;
          padding: 13px 16px;
          color: #ffb5c0;
          border: 1px solid rgba(255, 91, 116, 0.32);
          border-radius: 11px;
          background: rgba(255, 72, 100, 0.09);
          font-size: 13px;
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

        .conversation-panel {
          min-width: 0;
          overflow-y: auto;
          overflow-x: hidden;
          border-right: 1px solid #292d48;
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
          border: 0;
          border-radius: 10px;
          background: linear-gradient(
            135deg,
            #27abff,
            #8654f4
          );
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

        .filter-tabs {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 7px;
          padding: 0 24px 18px;
        }

        .filter-tabs button {
          padding: 8px;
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

        .conversation {
          position: relative;
          display: flex;
          gap: 12px;
          width: 100%;
          padding: 17px 20px;
          color: #ffffff;
          text-align: left;
          border: 0;
          border-top: 1px solid
            rgba(42, 46, 72, 0.65);
          background: transparent;
          cursor: pointer;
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

        .avatar,
        .message-avatar {
          display: grid;
          flex: 0 0 auto;
          place-items: center;
          color: #ffffff;
          background: linear-gradient(
            135deg,
            #2aa8ff,
            #8754f5
          );
          font-weight: 800;
        }

        .avatar {
          width: 44px;
          height: 44px;
          border-radius: 13px;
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
          overflow: hidden;
          font-size: 14px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .conversation-topline small {
          color: #8792b2;
          font-size: 10px;
        }

        .role {
          display: block;
          margin-top: 4px;
          color: #6fc2ff;
          font-size: 11px;
          text-transform: capitalize;
        }

        .conversation-preview {
          display: block;
          margin-top: 7px;
          overflow: hidden;
          color: #8e99b8;
          font-size: 11px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .unread-badge {
          position: absolute;
          right: 18px;
          bottom: 14px;
          display: grid;
          width: 21px;
          height: 21px;
          place-items: center;
          border-radius: 50%;
          background: #318dff;
          font-size: 10px;
          font-weight: 800;
        }

        .chat-panel {
          min-width: 0;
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

        .security-banner {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 16px 24px 0;
          padding: 13px 15px;
          border: 1px solid
            rgba(78, 142, 255, 0.28);
          border-radius: 12px;
          background: rgba(45, 106, 255, 0.08);
        }

        .security-banner > span {
          display: grid;
          width: 32px;
          height: 32px;
          place-items: center;
          border-radius: 9px;
          background: #268eff;
        }

        .security-banner strong {
          font-size: 12px;
        }

        .security-banner p {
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
          margin-bottom: 22px;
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
          align-items: flex-end;
          gap: 9px;
          margin-bottom: 14px;
        }

        .player-row {
          justify-content: flex-end;
        }

        .message-avatar {
          width: 30px;
          height: 30px;
          border-radius: 9px;
          font-size: 9px;
        }

        .message-bubble {
          max-width: 520px;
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
          background: linear-gradient(
            135deg,
            #248ff0,
            #7252e9
          );
        }

        .message-bubble p {
          margin: 0;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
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

        .icon-button,
        .send-button {
          border: 0;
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
        }

        .send-button:disabled {
          opacity: 0.55;
          cursor: not-allowed;
        }

        .contact-panel {
          min-width: 0;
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
          text-transform: capitalize;
        }

        .green-text {
          color: #40d391;
        }

        .profile-button {
          width: 100%;
          margin-top: 16px;
          padding: 13px;
          color: #ffffff;
          border: 0;
          border-radius: 10px;
          background: linear-gradient(
            135deg,
            #269fff,
            #8053ef
          );
          font-weight: 800;
          cursor: pointer;
        }

        .shared-section {
          margin-top: 26px;
          text-align: left;
        }

        .empty-media {
          display: grid;
          margin-top: 10px;
          padding: 25px 12px;
          place-items: center;
          color: #8995b5;
          border: 1px dashed #303650;
          border-radius: 11px;
          background: #15192b;
        }

        .empty-media p {
          margin: 8px 0 0;
          font-size: 11px;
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

        .page-state,
        .empty-chat,
        .no-messages,
        .panel-state,
        .empty-inbox,
        .contact-empty {
          display: grid;
          place-items: center;
          color: #8e99b8;
          text-align: center;
        }

        .page-state {
          min-height: 550px;
          border: 1px solid #292d48;
          border-radius: 18px;
          background: #101426;
        }

        .empty-chat {
          height: 100%;
          padding: 40px;
        }

        .empty-chat-illustration,
        .state-icon {
          margin-bottom: 15px;
          font-size: 36px;
        }

        .empty-chat h2,
        .page-state h2,
        .no-messages h3 {
          margin: 0;
          color: #ffffff;
        }

        .empty-chat p,
        .page-state p,
        .no-messages p {
          max-width: 370px;
          line-height: 1.6;
        }

        .empty-inbox {
          padding: 55px 24px;
        }

        .empty-inbox strong {
          color: #ffffff;
        }

        .empty-inbox p {
          margin: 8px 0 0;
          line-height: 1.5;
          font-size: 11px;
        }

        .panel-state {
          padding: 50px 20px;
        }

        .message-loader {
          height: 100%;
        }

        .contact-empty {
          height: 100%;
          line-height: 1.6;
        }

        .loader {
          width: 30px;
          height: 30px;
          margin-bottom: 14px;
          border: 3px solid #28304f;
          border-top-color: #3d98ff;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        .small-loader {
          width: 22px;
          height: 22px;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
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

          .page-header {
            flex-direction: column;
          }

          .messages-layout {
            grid-template-columns: 1fr;
            height: auto;
          }

          .conversation-panel {
            max-height: 420px;
            border-right: 0;
            border-bottom: 1px solid #292d48;
          }

          .chat-panel {
            min-height: 650px;
          }
        }

        @media (max-width: 560px) {
          h1 {
            font-size: 28px;
          }

          .chat-actions button:first-child {
            display: none;
          }

          .message-bubble {
            max-width: 88%;
          }

          .composer {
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
