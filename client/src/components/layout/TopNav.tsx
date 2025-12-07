import React from 'react';

export function TopNav() {
    return (
        <div className="h-14 border-b border-forest-800/50 bg-forest-900/80 backdrop-blur-md flex items-center px-4 justify-between z-50">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-forest-500 to-forest-700 rounded-lg shadow-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">I</span>
                </div>
                <span className="font-semibold text-forest-100 text-lg tracking-tight">IntelliDoc AI</span>
            </div>

            <div className="flex-1 max-w-xl mx-4">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search everything..."
                        className="w-full bg-forest-800/50 border border-forest-700 rounded-lg px-4 py-1.5 text-sm text-forest-100 focus:outline-none focus:ring-1 focus:ring-forest-500 placeholder-forest-500/50"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button className="p-2 hover:bg-forest-800 rounded-full transition-colors text-forest-400">
                    <div className="w-5 h-5 rounded-full border border-current" />
                </button>
                <div className="w-8 h-8 rounded-full bg-forest-700 border border-forest-600"></div>
            </div>
        </div>
    );
}
