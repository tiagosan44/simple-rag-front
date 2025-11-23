import { useState } from 'react';
import { ChatWindow } from './components/ChatWindow';
import { Sidebar } from './components/Sidebar';
import { useChat } from './hooks/useChat';
import type { Environment } from './types';

function App() {
  const [debugMode, setDebugMode] = useState(false);
  const [environment, setEnvironment] = useState<Environment>('local');
  const [topK, setTopK] = useState(4);

  const {
    messages,
    isLoading,
    error,
    selectedMessageId,
    setSelectedMessageId,
    sendMessage,
    clearChat,
    getSelectedMessageChunks,
  } = useChat();

  const handleSendMessage = (message: string) => {
    sendMessage(message, topK);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100 dark:bg-gray-900">
      {/* Top Bar */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              RAG Demo
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Retrieval-Augmented Generation Demo Application
            </p>
          </div>
          <div className="flex items-center gap-4">
            {/* Environment Selector */}
            <div className="flex items-center gap-2">
              <label
                htmlFor="environment"
                className="text-sm text-gray-700 dark:text-gray-300"
              >
                Environment:
              </label>
              <select
                id="environment"
                value={environment}
                onChange={(e) => setEnvironment(e.target.value as Environment)}
                className="rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="local">Local</option>
                <option value="staging">Staging</option>
              </select>
            </div>

            {/* Top K Selector */}
            <div className="flex items-center gap-2">
              <label
                htmlFor="topK"
                className="text-sm text-gray-700 dark:text-gray-300"
              >
                Top-K:
              </label>
              <input
                id="topK"
                type="number"
                min="1"
                max="10"
                value={topK}
                onChange={(e) => setTopK(parseInt(e.target.value) || 4)}
                className="w-16 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Debug Mode Toggle */}
            <div className="flex items-center gap-2">
              <label
                htmlFor="debugMode"
                className="text-sm text-gray-700 dark:text-gray-300"
              >
                Debug Mode:
              </label>
              <button
                id="debugMode"
                onClick={() => setDebugMode(!debugMode)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  debugMode
                    ? 'bg-blue-600'
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
                role="switch"
                aria-checked={debugMode}
                aria-label="Toggle debug mode"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    debugMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Clear Chat Button */}
            <button
              onClick={clearChat}
              className="px-4 py-2 text-sm bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Clear Chat
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-3">
        {/* Chat Window - takes 2 columns on desktop */}
        <div className="col-span-1 md:col-span-2 border-r border-gray-200 dark:border-gray-700">
          <ChatWindow
            messages={messages}
            isLoading={isLoading}
            error={error}
            onSendMessage={handleSendMessage}
            debugMode={debugMode}
            onMessageSelect={setSelectedMessageId}
            selectedMessageId={selectedMessageId}
          />
        </div>

        {/* Sidebar - takes 1 column on desktop */}
        <div className="col-span-1 hidden md:block">
          <Sidebar
            chunks={getSelectedMessageChunks()}
            selectedMessageId={selectedMessageId}
          />
        </div>
      </div>
    </div>
  );
}

export default App;


