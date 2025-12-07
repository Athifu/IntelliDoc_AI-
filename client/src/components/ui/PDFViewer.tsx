import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';

// Start Worker
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

interface PDFViewerProps {
    url: string;
}

export function PDFViewer({ url }: PDFViewerProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [numPages, setNumPages] = useState(0);
    const [scale, setScale] = useState(1.0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPdf = async () => {
            try {
                setLoading(true);
                const loadingTask = pdfjsLib.getDocument(url);
                const doc = await loadingTask.promise;
                setPdfDoc(doc);
                setNumPages(doc.numPages);
                setLoading(false);
            } catch (error) {
                console.error('Error loading PDF:', error);
                setLoading(false);
            }
        };

        if (url) {
            loadPdf();
        }
    }, [url]);

    useEffect(() => {
        const renderPage = async () => {
            if (!pdfDoc || !canvasRef.current) return;

            try {
                const page = await pdfDoc.getPage(currentPage);
                const viewport = page.getViewport({ scale });
                const canvas = canvasRef.current;
                const context = canvas.getContext('2d');

                if (!context) return;

                canvas.height = viewport.height;
                canvas.width = viewport.width;

                const renderContext: any = {
                    canvasContext: context,
                    viewport: viewport,
                };

                await page.render(renderContext).promise;
            } catch (error) {
                console.error('Error rendering page:', error);
            }
        };

        renderPage();
    }, [pdfDoc, currentPage, scale]);

    return (
        <div className="flex flex-col items-center gap-4 bg-forest-900/50 p-4 rounded-xl min-h-[500px]">
            {loading ? (
                <div className="text-forest-400 animate-pulse">Loading Document...</div>
            ) : (
                <>
                    <div className="sticky top-0 z-10 bg-forest-800/80 backdrop-blur px-4 py-2 rounded-lg flex items-center gap-4 shadow-lg border border-forest-700/50">
                        <button
                            disabled={currentPage <= 1}
                            onClick={() => setCurrentPage(prev => prev - 1)}
                            className="px-3 py-1 bg-forest-700 hover:bg-forest-600 rounded disabled:opacity-50 text-sm"
                        >
                            Previous
                        </button>
                        <span className="text-forest-200 text-sm">
                            Page {currentPage} of {numPages}
                        </span>
                        <button
                            disabled={currentPage >= numPages}
                            onClick={() => setCurrentPage(prev => prev + 1)}
                            className="px-3 py-1 bg-forest-700 hover:bg-forest-600 rounded disabled:opacity-50 text-sm"
                        >
                            Next
                        </button>
                        <div className="w-px h-4 bg-forest-600 mx-2" />
                        <button onClick={() => setScale(s => Math.max(0.5, s - 0.1))} className="text-forest-300 hover:text-white">-</button>
                        <span className="text-xs text-forest-400">{Math.round(scale * 100)}%</span>
                        <button onClick={() => setScale(s => Math.min(2.0, s + 0.1))} className="text-forest-300 hover:text-white">+</button>
                    </div>

                    <div className="overflow-auto w-full flex justify-center bg-forest-950/30 p-4 rounded-xl border border-forest-800/30">
                        <canvas ref={canvasRef} className="shadow-2xl rounded-sm" />
                    </div>
                </>
            )}
        </div>
    );
}
