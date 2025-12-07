import React from 'react';

export function BottomBar() {
    return (
        <div className="h-8 border-t border-forest-800/50 bg-forest-900/90 text-xs text-forest-400 flex items-center justify-between px-4 z-50">
            <div className="flex items-center gap-4">
                <span>Ready</span>
                <span className="w-px h-3 bg-forest-800"></span>
                <span>0 words</span>
            </div>
            <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-forest-500"></span>
                    Synced
                </span>
            </div>
        </div>
    );
}
