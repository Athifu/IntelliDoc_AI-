import React, { useState } from 'react';

export function NoteEditor() {
    const [content, setContent] = useState('# Project Notes\n\nStart typing your observations here...');

    return (
        <div className="h-full flex flex-col bg-forest-900/40 rounded-xl overflow-hidden border border-forest-800/50">
            <div className="p-2 border-b border-forest-800/50 flex gap-2 overflow-x-auto">
                {['Bold', 'Italic', 'List', 'Link', 'Image', 'Code'].map(tool => (
                    <button key={tool} className="px-3 py-1.5 text-xs font-medium text-forest-400 hover:text-forest-200 hover:bg-forest-800 rounded transition-colors">
                        {tool}
                    </button>
                ))}
            </div>
            <textarea
                className="flex-1 w-full bg-transparent p-4 text-forest-100 resize-none focus:outline-none font-mono text-sm leading-relaxed"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />
            <div className="p-2 bg-forest-900/60 border-t border-forest-800/50 text-xs text-forest-500 flex justify-end">
                Markdown Supported
            </div>
        </div>
    );
}
