import React, { useState, useCallback, useRef } from 'react';
import { Upload, Loader2, CheckCircle } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useDocumentStore } from '../../lib/store';

export function UploadArea() {
    const { addDocument, setIsUploading } = useDocumentStore();
    const [isDragging, setIsDragging] = useState(false);
    const [localUploading, setLocalUploading] = useState(false);
    const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setIsDragging(true);
        } else if (e.type === 'dragleave') {
            setIsDragging(false);
        }
    }, []);

    const uploadFile = async (file: File) => {
        setIsUploading(true);
        setLocalUploading(true);
        setUploadStatus('idle');

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('http://localhost:3001/api/upload', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) throw new Error('Upload failed');

            const data = await response.json();

            // Add to global store
            addDocument({
                id: Date.now().toString(),
                filename: data.file.filename,
                url: data.file.url,
                mimetype: data.file.mimetype,
                size: data.file.size,
                uploadDate: new Date()
            });

            console.log('Upload success:', data);
            setUploadStatus('success');
            setTimeout(() => setUploadStatus('idle'), 3000);
        } catch (error) {
            console.error('Upload error:', error);
            setUploadStatus('error');
        } finally {
            setIsUploading(false);
            setLocalUploading(false);
        }
    };

    const handleDrop = useCallback(async (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            await uploadFile(file);
        }
    }, []);

    const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            await uploadFile(e.target.files[0]);
        }
    };

    return (
        <div className="w-full">
            <div
                className={cn(
                    "relative border-2 border-dashed rounded-xl p-6 transition-all duration-200 ease-in-out text-center cursor-pointer group",
                    isDragging
                        ? "border-forest-400 bg-forest-800/50 scale-[1.02]"
                        : "border-forest-700/50 bg-forest-900/30 hover:border-forest-600 hover:bg-forest-800/30",
                    uploadStatus === 'error' && "border-red-500/50 bg-red-900/10"
                )}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => document.getElementById('file-upload')?.click()}
            >
                <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    onChange={handleFileInput}
                />

                <div className="flex flex-col items-center gap-3">
                    {localUploading ? (
                        <div className="w-12 h-12 rounded-full bg-forest-800 flex items-center justify-center animate-pulse">
                            <Loader2 className="animate-spin text-forest-400" size={24} />
                        </div>
                    ) : uploadStatus === 'success' ? (
                        <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                            <CheckCircle className="text-green-400" size={24} />
                        </div>
                    ) : (
                        <div className="w-12 h-12 rounded-full bg-forest-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Upload className="text-forest-400" size={24} />
                        </div>
                    )}

                    <div>
                        <h3 className="font-medium text-forest-200">
                            {localUploading ? 'Uploading...' : uploadStatus === 'success' ? 'Upload Complete!' : 'Click or drag file'}
                        </h3>
                        <p className="text-xs text-forest-500 mt-1">PDF, DOCX, TXT (Max 50MB)</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
