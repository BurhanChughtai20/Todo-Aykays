import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import Header from './components/Header';
import TodoList from './components/TodoList';
import TimeTools from './components/TimeTools';

const AppContent = () => {
  const { user } = useAuth();
  const [activeView, setActiveView] = useState('todo'); // 'todo' or 'time'

  if (!user) {
    return <Login />;
  }

  const views = [
    { id: 'todo', name: 'Todo List', icon: '📝' },
    { id: 'time', name: 'Time Tools', icon: '⏰' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <Header />

      {/* Navigation */}
      <div className="pt-4 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-white/20">
              {views.map((view) => (
                <button
                  key={view.id}
                  onClick={() => setActiveView(view.id)}
                  className={`px-6 py-3 text-sm font-medium rounded-xl transition-all duration-200 mx-1 ${activeView === view.id
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-white/50'
                    }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{view.icon}</span>
                    <span>{view.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main>
        {activeView === 'todo' ? <TodoList /> : <TimeTools />}
      </main>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
