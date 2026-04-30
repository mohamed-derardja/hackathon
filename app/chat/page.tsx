'use client';

import { PageWrapper } from '@/components/ui/PageWrapper';
import { ChatMessage } from '@/components/ui/ChatMessage';
import { GlassCard } from '@/components/ui/GlassCard';
import { teamMembers, chatMessages } from '@/data/team';
import { useState } from 'react';
import { Send, Hash } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ChatPage() {
  const [newMessage, setNewMessage] = useState('');

  return (
    <PageWrapper
      title="Team Chat"
      subtitle="Emergency team communication channel"
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Chat Messages */}
        <div className="lg:col-span-3">
          <GlassCard padding={false} className="flex flex-col h-[calc(100vh-220px)]">
            {/* Channel Header */}
            <div className="flex items-center gap-2 px-6 py-4 border-b border-white/10">
              <Hash className="w-4 h-4 text-cyan" />
              <span className="text-sm font-semibold text-white">emergency-general</span>
              <span className="text-xs text-white/30 ml-2">{chatMessages.length} messages</span>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {chatMessages.map((msg, i) => (
                <ChatMessage
                  key={msg.id}
                  message={msg}
                  index={i}
                  isOwnMessage={msg.senderId === 'T001'}
                />
              ))}
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-white/10">
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-cyan/30 transition-all"
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && setNewMessage('')}
                />
                <button
                  className="p-2.5 rounded-xl bg-cyan/10 border border-cyan/20 text-cyan hover:bg-cyan/20 transition-colors"
                  onClick={() => setNewMessage('')}
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Team Members Sidebar */}
        <div className="lg:col-span-1">
          <GlassCard>
            <h3 className="text-sm font-semibold text-white mb-4">Team Members</h3>
            <div className="space-y-3">
              {teamMembers.map((member, i) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold text-white/60">
                      {member.avatar}
                    </div>
                    <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-navy-light ${
                      member.isOnline ? 'bg-success' : 'bg-white/20'
                    }`} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-white truncate">{member.name}</p>
                    <p className="text-[10px] text-white/30 truncate">{member.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </PageWrapper>
  );
}
