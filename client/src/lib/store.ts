import { create } from 'zustand';

export interface Doc {
    id: string;
    filename: string;
    url: string;
    mimetype: string;
    size: number;
    uploadDate: Date;
}

interface DocumentStore {
    documents: Doc[];
    currentDoc: Doc | null;
    isUploading: boolean;
    addDocument: (doc: Doc) => void;
    setCurrentDoc: (doc: Doc) => void;
    setIsUploading: (isUploading: boolean) => void;
}

export const useDocumentStore = create<DocumentStore>((set) => ({
    documents: [],
    currentDoc: null,
    isUploading: false,
    addDocument: (doc) => set((state) => ({
        documents: [doc, ...state.documents],
        currentDoc: doc // Auto-select new document
    })),
    setCurrentDoc: (doc) => set({ currentDoc: doc }),
    setIsUploading: (isUploading) => set({ isUploading }),
}));
