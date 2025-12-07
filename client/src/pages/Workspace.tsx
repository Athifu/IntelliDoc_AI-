import React, { useState } from 'react';
import { MessageSquare, FileText, PenTool, BookOpen } from 'lucide-react';
import { PDFViewer } from '../components/ui/PDFViewer';
import { ChatInterface } from '../components/ui/ChatInterface';
import { NoteEditor } from '../components/ui/NoteEditor';
import { Studio } from '../components/ui/Studio';
import { cn } from '../lib/utils';
import { useDocumentStore } from '../lib/store';

export function Workspace() {
    const [activeTab, setActiveTab] = useState<'chat' | 'reader' | 'notes' | 'studio'>('reader');
    const { currentDoc } = useDocumentStore();

    const tabs = [
        { id: 'chat', label: 'Chat', icon: MessageSquare },
        { id: 'reader', label: 'Reader', icon: BookOpen },
        { id: 'notes', label: 'Notes', icon: PenTool },
        { id: 'studio', label: 'Studio', icon: FileText },
    ];

    return (
        <div className="h-full flex flex-col">
            {/* Tab Navigation */}
            <div className="flex items-center gap-1 bg-forest-900/40 p-1 rounded-lg w-fit mb-6 border border-forest-800/50">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
                            activeTab === tab.id
                                ? "bg-forest-700 text-white shadow-sm"
                                : "text-forest-400 hover:text-forest-200 hover:bg-forest-800/50"
                        )}
                    >
                        <tab.icon size={16} />
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="flex-1 min-h-0">
                {activeTab === 'reader' && (
                    <div className="h-full flex flex-col gap-4">
                        {!currentDoc ? (
                            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-forest-800 rounded-2xl bg-forest-900/20">
                                <BookOpen size={48} className="text-forest-600 mb-4" />
                                <h3 className="text-xl font-semibold text-forest-200 mb-2">No Document Selected</h3>
                                <p className="text-forest-400 max-w-md">
                                    Select a document from the sidebar or upload a new one to start reading and analyzing.
                                </p>
                            </div>
                        ) : (
                            <PDFViewer url={currentDoc.url} />
                        )}
                    </div>
                )}

                {activeTab === 'chat' && (
                    <div className="h-full">
                        <ChatInterface />
                    </div>
                )}
                {activeTab === 'notes' && (
                    <div className="h-full">
                        <NoteEditor />
                    </div>
                )}
                {activeTab === 'studio' && (
                    <div className="h-full">
                        <Studio />
                    </div>
                )}
            </div>
        </div>
    );
}
