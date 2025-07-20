import React, { useState, useEffect } from 'react';

const Clock = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-US', {
            hour12: true,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    const formatDate = (date) => {
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-white/20">
            <div className="text-center">
                <div className="mb-4">
                    <div className="text-6xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                        {formatTime(time)}
                    </div>
                    <div className="text-lg text-gray-600 font-medium">
                        {formatDate(time)}
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-6">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">
                            {time.getHours().toString().padStart(2, '0')}
                        </div>
                        <div className="text-sm text-gray-600">Hours</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">
                            {time.getMinutes().toString().padStart(2, '0')}
                        </div>
                        <div className="text-sm text-gray-600">Minutes</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">
                            {time.getSeconds().toString().padStart(2, '0')}
                        </div>
                        <div className="text-sm text-gray-600">Seconds</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Clock; 