import React, { useState, useEffect, useRef } from 'react';

const Timer = () => {
    const [timeLeft, setTimeLeft] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [customTime, setCustomTime] = useState({ hours: 0, minutes: 0, seconds: 0 });
    const intervalRef = useRef(null);

    const presetTimes = [
        { label: '5 min', value: 5 * 60 },
        { label: '10 min', value: 10 * 60 },
        { label: '15 min', value: 15 * 60 },
        { label: '25 min', value: 25 * 60 },
        { label: '30 min', value: 30 * 60 },
        { label: '1 hour', value: 60 * 60 }
    ];

    useEffect(() => {
        if (isRunning && !isPaused && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft(prevTime => {
                    if (prevTime <= 1) {
                        setIsRunning(false);
                        setIsPaused(false);
                        // Play notification sound or show alert
                        if ('Notification' in window && Notification.permission === 'granted') {
                            new Notification('Timer Complete!', {
                                body: 'Your timer has finished!',
                                icon: '/favicon.ico'
                            });
                        }
                        return 0;
                    }
                    return prevTime - 1;
                });
            }, 1000);
        } else {
            clearInterval(intervalRef.current);
        }

        return () => clearInterval(intervalRef.current);
    }, [isRunning, isPaused, timeLeft]);

    const startTimer = () => {
        if (timeLeft > 0) {
            setIsRunning(true);
            setIsPaused(false);
        }
    };

    const pauseTimer = () => {
        setIsPaused(true);
    };

    const resumeTimer = () => {
        setIsPaused(false);
    };

    const stopTimer = () => {
        setIsRunning(false);
        setIsPaused(false);
        setTimeLeft(0);
    };

    const setPresetTime = (seconds) => {
        setTimeLeft(seconds);
        setIsRunning(false);
        setIsPaused(false);
    };

    const setCustomTimer = () => {
        const totalSeconds = customTime.hours * 3600 + customTime.minutes * 60 + customTime.seconds;
        if (totalSeconds > 0) {
            setTimeLeft(totalSeconds);
            setIsRunning(false);
            setIsPaused(false);
        }
    };

    const formatTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        return {
            hours: hours.toString().padStart(2, '0'),
            minutes: minutes.toString().padStart(2, '0'),
            seconds: secs.toString().padStart(2, '0')
        };
    };

    const { hours, minutes, seconds } = formatTime(timeLeft);

    return (
        <div className="bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-white/20">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Timer</h2>

                {/* Time Display */}
                <div className="mb-8">
                    <div className="text-6xl font-mono font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                        {hours}:{minutes}:{seconds}
                    </div>
                    <div className="text-lg text-gray-600">
                        {timeLeft === 0 ? 'Set a timer' : isRunning ? 'Running...' : isPaused ? 'Paused' : 'Ready'}
                    </div>
                </div>

                {/* Controls */}
                <div className="flex justify-center space-x-4 mb-8">
                    {!isRunning && timeLeft > 0 && (
                        <button
                            onClick={startTimer}
                            className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-xl hover:from-green-600 hover:to-emerald-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Start</span>
                        </button>
                    )}

                    {isRunning && !isPaused && (
                        <button
                            onClick={pauseTimer}
                            className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-xl hover:from-yellow-600 hover:to-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Pause</span>
                        </button>
                    )}

                    {isPaused && (
                        <button
                            onClick={resumeTimer}
                            className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Resume</span>
                        </button>
                    )}

                    {(isRunning || isPaused) && (
                        <button
                            onClick={stopTimer}
                            className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-xl hover:from-red-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            <span>Stop</span>
                        </button>
                    )}
                </div>

                {/* Preset Times */}
                <div className="mb-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Start</h3>
                    <div className="grid grid-cols-3 gap-3">
                        {presetTimes.map((preset, index) => (
                            <button
                                key={index}
                                onClick={() => setPresetTime(preset.value)}
                                className="bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 px-4 py-3 rounded-xl hover:from-indigo-200 hover:to-purple-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 font-medium"
                            >
                                {preset.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Custom Timer */}
                <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Custom Timer</h3>
                    <div className="flex space-x-3 mb-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Hours</label>
                            <input
                                type="number"
                                min="0"
                                max="23"
                                value={customTime.hours}
                                onChange={(e) => setCustomTime(prev => ({ ...prev, hours: parseInt(e.target.value) || 0 }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Minutes</label>
                            <input
                                type="number"
                                min="0"
                                max="59"
                                value={customTime.minutes}
                                onChange={(e) => setCustomTime(prev => ({ ...prev, minutes: parseInt(e.target.value) || 0 }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Seconds</label>
                            <input
                                type="number"
                                min="0"
                                max="59"
                                value={customTime.seconds}
                                onChange={(e) => setCustomTime(prev => ({ ...prev, seconds: parseInt(e.target.value) || 0 }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                    <button
                        onClick={setCustomTimer}
                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                        Set Custom Timer
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Timer; 