import React, { useState } from 'react';
import Clock from './Clock';
import Stopwatch from './Stopwatch';
import Timer from './Timer';

const TimeTools = () => {
    const [activeTool, setActiveTool] = useState('clock');

    const tools = [
        { id: 'clock', name: 'Clock', icon: '🕐' },
        { id: 'stopwatch', name: 'Stopwatch', icon: '⏱️' },
        { id: 'timer', name: 'Timer', icon: '⏰' }
    ];

    const renderTool = () => {
        switch (activeTool) {
            case 'clock':
                return <Clock />;
            case 'stopwatch':
                return <Stopwatch />;
            case 'timer':
                return <Timer />;
            default:
                return <Clock />;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
            <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
                {/* Header */}
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                        Time Tools
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Everything you need to manage time effectively
                    </p>
                </div>

                {/* Navigation */}
                <div className="mb-8">
                    <div className="flex justify-center">
                        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-white/20">
                            {tools.map((tool) => (
                                <button
                                    key={tool.id}
                                    onClick={() => setActiveTool(tool.id)}
                                    className={`px-6 py-3 text-sm font-medium rounded-xl transition-all duration-200 mx-1 ${activeTool === tool.id
                                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                                            : 'text-gray-700 hover:text-gray-900 hover:bg-white/50'
                                        }`}
                                >
                                    <div className="flex items-center space-x-2">
                                        <span className="text-lg">{tool.icon}</span>
                                        <span>{tool.name}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Tool Content */}
                <div className="flex justify-center">
                    {renderTool()}
                </div>

                {/* Features Overview */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 text-center">
                        <div className="text-3xl mb-3">🕐</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-time Clock</h3>
                        <p className="text-gray-600 text-sm">
                            Always know the current time with our beautiful, accurate clock display
                        </p>
                    </div>
                    <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 text-center">
                        <div className="text-3xl mb-3">⏱️</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Precision Stopwatch</h3>
                        <p className="text-gray-600 text-sm">
                            Track time with millisecond precision, lap times, and easy controls
                        </p>
                    </div>
                    <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 text-center">
                        <div className="text-3xl mb-3">⏰</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Timer</h3>
                        <p className="text-gray-600 text-sm">
                            Set custom countdowns with presets, pause/resume, and notifications
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TimeTools; 