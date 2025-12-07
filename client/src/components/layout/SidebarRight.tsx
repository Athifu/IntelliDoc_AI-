import React from 'react';
import { cn } from '../../lib/utils';
import { Sparkles, Zap, Brain, MessageSquare } from 'lucide-react';

interface SidebarRightProps {
    collapsed: boolean;
}

export function SidebarRight({ collapsed }: SidebarRightProps) {
    return (
        <div className={cn(
            "h-full border-l border-forest-800/50 bg-forest-900/30 flex flex-col transition-all duration-300",
            collapsed ? "w-[60px]" : "w-[300px]"
        )}>
            {!collapsed ? (
                <>
                    <div className="p-4 border-b border-forest-800/50 flex items-center gap-2">
                        <Sparkles className="text-forest-400" size={18} />
                        <span className="font-medium text-forest-200">AI Assistant</span>
                    </div>

                    <div className="flex-1 p-4 space-y-6 overflow-y-auto">
                        <div>
                            <div className="text-xs font-semibold text-forest-500 uppercase tracking-wider mb-3">Quick Actions</div>
                            <div className="space-y-2">
                                <button className="w-full text-left p-3 rounded-lg bg-forest-800/30 hover:bg-forest-800/50 border border-forest-700/30 transition-colors group">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Zap size={14} className="text-yellow-500/80" />
                                        <span className="text-sm text-forest-200 group-hover:text-white">Summarize</span>
                                    </div>
                                    <div className="text-xs text-forest-500 line-clamp-1">Generate concise summary of selected docs</div>
                                </button>

                                <button className="w-full text-left p-3 rounded-lg bg-forest-800/30 hover:bg-forest-800/50 border border-forest-700/30 transition-colors group">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Brain size={14} className="text-purple-500/80" />
                                        <span className="text-sm text-forest-200 group-hover:text-white">Flashcards</span>
                                    </div>
                                    <div className="text-xs text-forest-500 line-clamp-1">Create study aids from content</div>
                                </button>
                            </div>
                        </div>

                        <div>
                            <div className="text-xs font-semibold text-forest-500 uppercase tracking-wider mb-3">Recent generations</div>
                            <div className="text-xs text-forest-500 italic">No content generated yet.</div>
                        </div>
                    </div>
                </>
            ) : (
                <div className="flex flex-col items-center py-4 gap-4">
                    <button className="p-2 text-forest-400 hover:text-forest-200"><Sparkles size={20} /></button>
                    <button className="p-2 text-forest-400 hover:text-forest-200"><Zap size={20} /></button>
                </div>
            )}
        </div>
    );
}
