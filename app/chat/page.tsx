'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import MessageList from '@/components/MessageList';
import MessageInput from '@/components/MessageInput';

export default function ChatPage() {
  const [username, setUsername] = useState<string>('');
  const router = useRouter();

  useEffect(() => {
    // 檢查是否有使用者名稱
    const storedUsername = sessionStorage.getItem('username');
    if (!storedUsername) {
      // 若沒有使用者名稱，導向首頁
      router.push('/');
    } else {
      setUsername(storedUsername);
    }
  }, [router]);

  const handleLogout = () => {
    sessionStorage.removeItem('username');
    router.push('/');
  };

  if (!username) {
    return null; // 載入中
  }

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* 頂部導覽列 */}
      <header className="bg-indigo-600 text-white p-4 shadow-md">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">即時聊天室</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm">
              使用者：<span className="font-semibold">{username}</span>
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-indigo-700 hover:bg-indigo-800 rounded-lg text-sm transition-colors"
            >
              登出
            </button>
          </div>
        </div>
      </header>

      {/* 聊天訊息區域 */}
      <main className="flex-1 overflow-hidden max-w-4xl w-full mx-auto">
        <MessageList currentUsername={username} />
      </main>

      {/* 訊息輸入區域 */}
      <footer className="bg-white border-t border-gray-200 p-4">
        <div className="max-w-4xl mx-auto">
          <MessageInput username={username} />
        </div>
      </footer>
    </div>
  );
}
