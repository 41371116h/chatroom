'use client';

import { useState } from 'react';
import { database } from '@/lib/firebase';
import { ref, push } from 'firebase/database';

interface MessageInputProps {
  username: string;
}

export default function MessageInput({ username }: MessageInputProps) {
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!message.trim() || isSending || !database) return;

    setIsSending(true);

    try {
      // 建立訊息資料
      const newMessage = {
        username,
        text: message.trim(),
        timestamp: Date.now(),
      };

      // 寫入 Firebase Realtime Database
      const messagesRef = ref(database, 'messages');
      await push(messagesRef, newMessage);

      // 清空輸入框
      setMessage('');
    } catch (error) {
      console.error('發送訊息失敗:', error);
      alert('發送訊息失敗，請稍後再試');
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Ctrl/Cmd + Enter 發送訊息
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="輸入訊息... (Ctrl+Enter 發送)"
        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none text-gray-800"
        rows={1}
        maxLength={500}
        disabled={isSending}
      />
      <button
        type="submit"
        disabled={!message.trim() || isSending}
        className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors duration-200"
      >
        {isSending ? '發送中...' : '發送'}
      </button>
    </form>
  );
}
