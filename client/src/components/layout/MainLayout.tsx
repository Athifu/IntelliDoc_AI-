import React, { useState } from 'react';
import { TopNav } from './TopNav';
import { BottomBar } from './BottomBar';
import { SidebarLeft } from './SidebarLeft';
import { SidebarRight } from './SidebarRight';
import { Outlet } from 'react-router-dom';

export function MainLayout() {
    const [leftCollapsed, setLeftCollapsed] = useState(false);
    const [rightCollapsed, setRightCollapsed] = useState(false);

    return (
        <div className="h-screen w-screen bg-forest-950 flex flex-col text-forest-100 overflow-hidden font-sans selection:bg-forest-500/30">
            <TopNav />

            <div className="flex-1 flex overflow-hidden relative">
                <SidebarLeft collapsed={leftCollapsed} />

                {/* Toggle Buttons (Absolute or part of panels, simplifying to just render panels and content for now. 
            Real implementation would have resize handles or toggle buttons on the ui) */}

                <main className="flex-1 relative flex flex-col min-w-0 bg-forest-900/50 backdrop-blur-sm">
                    {/* Tab/Content Area */}
                    <div className="flex-1 overflow-auto p-6 scrollbar-thin scrollbar-thumb-forest-700 scrollbar-track-transparent">
                        <Outlet />
                    </div>
                </main>

                <SidebarRight collapsed={rightCollapsed} />
            </div>

            <BottomBar />
        </div>
    );
}
