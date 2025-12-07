import React from 'react';
import { cn } from '../../lib/utils';
import { FileText, Folder, Plus, Search, Settings } from 'lucide-react';
import { UploadArea } from '../ui/UploadArea';
import { useDocumentStore } from '../../lib/store';

interface SidebarLeftProps {
    collapsed: boolean;
}

export function SidebarLeft({ collapsed }: SidebarLeftProps) {
    const { documents, currentDoc, setCurrentDoc } = useDocumentStore();
    return (
        <div className={cn(
            "h-full border-r border-forest-800/50 bg-forest-900/30 flex flex-col transition-all duration-300",
            collapsed ? "w-[60px]" : "w-[300px]"
        )}>
            {!collapsed ? (
                <>
                    <div className="p-4 space-y-4">
                        <UploadArea />

                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 text-forest-500" size={14} />
                            <input
                                className="w-full bg-forest-900/50 border border-forest-800 rounded-lg pl-9 pr-3 py-2 text-sm text-forest-200 focus:outline-none focus:border-forest-600"
                                placeholder="Filter sources..."
                            />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto px-2 py-2">
                        <div className="text-xs font-semibold text-forest-500 uppercase tracking-wider px-3 mb-2">Sources</div>
                        {documents.length === 0 ? (
                            <div className="px-3 py-4 text-center">
                                <p className="text-xs text-forest-500">No documents yet.</p>
                                <p className="text-[10px] text-forest-600 mt-1">Upload a PDF to get started.</p>
                            </div>
                        ) : (
                            documents.map(doc => (
                                <div
                                    key={doc.id}
                                    onClick={() => setCurrentDoc(doc)}
                                    className={cn(
                                        "flex items-center gap-3 p-2 hover:bg-forest-800/50 rounded-lg cursor-pointer group transition-colors",
                                        currentDoc?.id === doc.id ? "bg-forest-800/80 border border-forest-700/50 shadow-sm" : ""
                                    )}
                                >
                                    <FileText size={16} className={cn(
                                        "transition-colors",
                                        currentDoc?.id === doc.id ? "text-forest-200" : "text-forest-400 group-hover:text-forest-300"
                                    )} />
                                    <div className="flex-1 overflow-hidden">
                                        <div className="text-sm text-forest-200 truncate">{doc.filename}</div>
                                        <div className="text-[10px] text-forest-500">
                                            {(doc.size / 1024 / 1024).toFixed(1)} MB • {new Date(doc.uploadDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="p-4 border-t border-forest-800/50">
                        <div className="flex items-center gap-3 text-forest-400 hover:text-forest-200 cursor-pointer">
                            <Settings size={18} />
                            <span className="text-sm">Settings</span>
                        </div>
                    </div>
                </>
            ) : (
                <div className="flex flex-col items-center py-4 gap-4">
                    <button className="w-10 h-10 bg-forest-700/50 hover:bg-forest-600/50 rounded-lg flex items-center justify-center text-forest-200">
                        <Plus size={20} />
                    </button>
                    <div className="w-8 h-px bg-forest-800" />
                    <button className="p-2 text-forest-400 hover:text-forest-200"><FileText size={20} /></button>
                    <button className="p-2 text-forest-400 hover:text-forest-200"><Folder size={20} /></button>
                </div>
            )}
        </div>
    );
}
