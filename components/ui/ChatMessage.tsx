'use client';

import { ChatMessage as ChatMessageType } from '@/types';
import { AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChatMessageProps {
  message: ChatMessageType;
  index?: number;
  isOwnMessage?: boolean;
}

export function ChatMessage({ message, index = 0, isOwnMessage = false }: ChatMessageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      className={`flex gap-3 ${isOwnMessage ? 'flex-row-reverse' : ''}`}
    >
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
        isOwnMessage
          ? 'bg-gradient-to-br from-cyan to-blue-500 text-white'
          : 'bg-white/10 text-white/60'
      }`}>
        {message.senderName.split(' ').slice(-1)[0].slice(0, 2).toUpperCase()}
      </div>

      {/* Bubble */}
      <div className={`max-w-[70%] ${isOwnMessage ? 'items-end' : 'items-start'}`}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-semibold text-white/70">{message.senderName}</span>
          <span className="text-[10px] text-white/30 font-mono">{message.timestamp}</span>
          {message.isUrgent && (
            <AlertTriangle className="w-3 h-3 text-emergency" />
          )}
        </div>
        <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
          message.isUrgent
            ? 'bg-emergency/10 border border-emergency/20 text-white'
            : isOwnMessage
              ? 'bg-cyan/10 border border-cyan/20 text-white'
              : 'bg-white/5 border border-white/10 text-white/80'
        }`}>
          {message.text}
        </div>
      </div>
    </motion.div>
  );
}
