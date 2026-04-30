'use client';

import { PageWrapper } from '@/components/ui/PageWrapper';
import { ChatMessage } from '@/components/ui/ChatMessage';
import { GlassCard } from '@/components/ui/GlassCard';
import { teamMembers, chatMessages } from '@/data/team';
import { useState } from 'react';
import { Send, Hash, Paperclip, Smile } from 'lucide-react';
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
            <div className="flex items-center gap-2 px-6 py-4 border-b" style={{ borderColor: 'var(--border-light)' }}>
              <div className="w-7 h-7 rounded-lg bg-[var(--light-mint)] flex items-center justify-center">
                <Hash className="w-3.5 h-3.5 text-[var(--primary-teal)]" />
              </div>
              <span className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>emergency-general</span>
              <span className="text-[10px] font-semibold ml-2 px-2 py-0.5 rounded-full" style={{ color: 'var(--text-muted)', backgroundColor: 'var(--light-mint)' }}>{chatMessages.length} messages</span>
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
            <div className="px-4 py-3 border-t" style={{ borderColor: 'var(--border-light)' }}>
              <div className="flex items-center gap-3">
                <button className="p-2 rounded-lg hover:bg-[var(--light-mint)] transition-colors" style={{ color: 'var(--text-muted)' }}>
                  <Paperclip className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="input-themed flex-1 py-2.5 text-sm"
                  value={newMessage}
                  onChange={e => setNewMessage(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && setNewMessage('')}
                />
                <button className="p-2 rounded-lg hover:bg-[var(--light-mint)] transition-colors" style={{ color: 'var(--text-muted)' }}>
                  <Smile className="w-4 h-4" />
                </button>
                <button
                  className="p-2.5 rounded-xl text-white transition-all hover:shadow-lg hover:-translate-y-0.5"
                  style={{ backgroundColor: 'var(--primary-teal)' }}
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
            <h3 className="text-sm font-bold mb-4" style={{ color: 'var(--text-main)' }}>Team Members</h3>
            <div className="space-y-3">
              {teamMembers.map((member, i) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-[var(--light-mint)] transition-colors cursor-pointer"
                >
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ backgroundColor: 'var(--light-mint)', color: 'var(--primary-teal)' }}>
                      {member.avatar}
                    </div>
                    <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 ${
                      member.isOnline ? 'bg-green-500' : 'bg-gray-300'
                    }`} style={{ borderColor: 'var(--bg-card)' }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate" style={{ color: 'var(--text-main)' }}>{member.name}</p>
                    <p className="text-[10px] truncate" style={{ color: 'var(--text-muted)' }}>{member.role}</p>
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
