"use client";

import { useNexusStore, Message, User } from "@/lib/store";
import { Settings, Mail, Search, Send, ArrowLeft, Image as ImageIcon, Smile, MoreVertical } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect, useRef, Suspense } from "react";
import { cn } from "@/lib/utils";

function MessagesContent() {
  const store = useNexusStore();
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const queryUserId = searchParams ? searchParams.get("userId") : null;
  const [selectedUserId, setSelectedUserId] = useState<string | null>(queryUserId);
  const [inputText, setInputText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Track mobile view: either 'list' of conversations or 'chat' details
  const [mobileView, setMobileView] = useState<'list' | 'chat'>(queryUserId ? 'chat' : 'list');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync selected user when URL query changes
  useEffect(() => {
    if (queryUserId) {
      setSelectedUserId(queryUserId);
      setMobileView('chat');
    }
  }, [queryUserId]);

  // Scroll to bottom whenever messages list changes or user changes
  const activeMessages = selectedUserId ? store.chats[selectedUserId] || [] : [];
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeMessages, selectedUserId]);

  const handleSendMessage = () => {
    if (!inputText.trim() || !selectedUserId) return;
    store.sendMessage(selectedUserId, inputText.trim());
    setInputText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  const selectedUser = selectedUserId ? store.users[selectedUserId] : null;

  // Filter conversation list based on search query
  const conversationUsers = Object.values(store.users)
    .filter(u => u.id !== 'me') // Exclude current user
    .filter(u => {
      if (!searchQuery.trim()) return true;
      const clean = searchQuery.toLowerCase();
      return u.name.toLowerCase().includes(clean) || u.handle.toLowerCase().includes(clean);
    });

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Conversations List Panel */}
      <div className={cn(
        "w-full md:w-80 xl:w-[350px] flex flex-col border-r h-full overflow-y-auto flex-shrink-0",
        mobileView === 'chat' && "hidden md:flex"
      )}>
        <div className="sticky top-0 bg-[var(--background)]/80 backdrop-blur-md z-10 p-4 pb-2 border-b">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold">Messages</h1>
            <div className="flex gap-2">
              <button className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors">
                <Settings className="h-5 w-5" />
              </button>
              <button className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors">
                <Mail className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4 px-4 py-2 bg-[var(--surface)] rounded-full group focus-within:bg-transparent focus-within:ring-1 focus-within:ring-primary transition-all">
            <Search className="h-5 w-5 text-secondary group-focus-within:text-primary" />
            <input 
              placeholder="Search Direct Messages" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none w-full text-sm"
            />
          </div>
        </div>

        <div className="flex flex-col">
          {conversationUsers.map((user) => {
            const userChats = store.chats[user.id] || [];
            const lastMsg = userChats[userChats.length - 1];
            const isSelected = selectedUserId === user.id;

            return (
              <div 
                key={user.id} 
                onClick={() => {
                  setSelectedUserId(user.id);
                  setMobileView('chat');
                  router.push(`/messages?userId=${user.id}`, { scroll: false });
                }}
                className={cn(
                  "px-4 py-4 hover:bg-[var(--surface-hover)] transition-colors cursor-pointer flex gap-3 relative border-b",
                  isSelected && "bg-[var(--surface)] border-r-2 border-primary"
                )}
              >
                <div className="h-12 w-12 relative rounded-full overflow-hidden flex-shrink-0 bg-neutral-200 dark:bg-neutral-800">
                  <Image src={user.avatar} alt={user.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center gap-1">
                    <span className="font-bold truncate text-sm hover:underline">{user.name}</span>
                    <span className="text-secondary text-xs whitespace-nowrap">@{user.handle.replace('@', '')}</span>
                  </div>
                  <p className="text-secondary text-sm truncate mt-0.5">
                    {lastMsg ? lastMsg.text : "No messages yet"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Chat Panel */}
      <div className={cn(
        "flex-1 flex flex-col h-full overflow-hidden bg-[var(--background)]",
        mobileView === 'list' && "hidden md:flex"
      )}>
        {selectedUser ? (
          <>
            {/* Chat Sticky Header */}
            <div className="p-4 border-b flex items-center justify-between sticky top-0 bg-[var(--background)]/90 backdrop-blur-md z-10 flex-shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <button 
                  onClick={() => {
                    setMobileView('list');
                    router.push("/messages", { scroll: false });
                  }}
                  className="md:hidden p-1 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-full transition-colors"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>

                <Link href={`/profile/${selectedUser.id}`} className="h-10 w-10 relative rounded-full overflow-hidden flex-shrink-0 bg-neutral-200 dark:bg-neutral-800 block">
                  <Image src={selectedUser.avatar} alt={selectedUser.name} fill className="object-cover" />
                </Link>

                <div className="min-w-0 flex flex-col">
                  <Link href={`/profile/${selectedUser.id}`} className="font-bold hover:underline truncate text-base block">{selectedUser.name}</Link>
                  <span className="text-secondary text-xs truncate">{selectedUser.handle}</span>
                </div>
              </div>

              <button className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-full transition-colors">
                <MoreVertical className="h-5 w-5 text-secondary" />
              </button>
            </div>

            {/* Message History Thread */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {activeMessages.map((msg) => {
                const isMe = msg.senderId === 'me';
                return (
                  <div 
                    key={msg.id}
                    className={cn(
                      "flex flex-col max-w-[70%] rounded-2xl px-4 py-2.5 text-sm",
                      isMe 
                        ? "bg-primary text-white self-end rounded-br-none" 
                        : "bg-[var(--surface)] text-[var(--foreground)] self-start rounded-bl-none"
                    )}
                  >
                    <p className="leading-relaxed break-words">{msg.text}</p>
                    <span className={cn(
                      "text-[9px] mt-1 self-end block",
                      isMe ? "text-white/70" : "text-secondary"
                    )}>
                      {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                );
              })}
              
              {/* Scroll anchor */}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input Bar */}
            <div className="p-4 border-t bg-[var(--background)] flex-shrink-0">
              <div className="flex items-center gap-2 px-4 py-2 bg-[var(--surface)] rounded-full">
                <button className="p-1.5 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-full text-primary transition-colors">
                  <ImageIcon className="h-5 w-5" />
                </button>
                <button className="p-1.5 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-full text-primary transition-colors">
                  <Smile className="h-5 w-5" />
                </button>
                
                <input 
                  type="text"
                  placeholder="Start a new message"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="bg-transparent border-none outline-none flex-1 text-sm text-[var(--foreground)]"
                />

                <button 
                  onClick={handleSendMessage}
                  disabled={!inputText.trim()}
                  className="p-2 bg-primary disabled:opacity-50 text-white rounded-full transition-colors flex items-center justify-center hover:bg-primary-hover"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          /* Empty State Placeholder (when no chat is active) */
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-transparent">
            <div className="h-16 w-16 bg-[var(--surface)] rounded-full flex items-center justify-center mb-4">
              <Mail className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-2xl font-extrabold mb-2">Select a message</h2>
            <p className="text-secondary max-w-sm">
              Choose from your existing conversations, start a new one, or click on "Message" on someone's profile!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MessagesPage() {
  return (
    <Suspense fallback={
      <div className="flex h-screen w-full items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-12 w-12 bg-[var(--surface)] rounded-full mb-4"></div>
          <div className="h-4 w-32 bg-[var(--surface)] rounded"></div>
        </div>
      </div>
    }>
      <MessagesContent />
    </Suspense>
  );
}
