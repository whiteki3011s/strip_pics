import React from 'react';
import { motion } from 'framer-motion';

const RECENT_ORDERS = [
    { id: '#0042', time: '10:05 AM', items: '4 Photos', status: 'Ready' },
    { id: '#0041', time: '09:58 AM', items: '4 Photos', status: 'Picked Up' },
    { id: '#0040', time: '09:45 AM', items: '4 Photos', status: 'Picked Up' },
];

const GallerySidebar = () => {
    return (
        <div className="hidden lg:flex flex-col h-[600px] py-4">
            <div className="bg-white/90 backdrop-blur-sm border-2 border-latte shadow-card rounded-3xl p-1 flex-1 flex flex-col w-full -rotate-1 hover:rotate-0 transition-transform duration-500">

                {/* Inner Border for Receipt Look */}
                <div className="flex-1 border-2 border-dashed border-latte/50 rounded-[20px] p-4 flex flex-col gap-4 overflow-hidden relative">

                    {/* Header */}
                    <div className="text-center border-b-2 border-dotted border-latte/50 pb-4">
                        <h3 className="font-cute text-2xl text-coffee tracking-tight">ORDERS</h3>
                        <p className="font-soft text-[10px] text-coffee/60 uppercase tracking-[0.2em] mt-1">Ready for Pickup</p>
                    </div>

                    {/* Order List */}
                    <div className="flex-1 overflow-y-auto no-scrollbar pr-1 flex flex-col gap-3">
                        {RECENT_ORDERS.map((order, i) => (
                            <motion.div
                                key={order.id}
                                whileHover={{ scale: 1.02, x: 2 }}
                                className="bg-cream/30 p-3 rounded-xl border border-latte/10 flex justify-between items-center cursor-pointer group hover:bg-cream/60 transition-colors"
                            >
                                <div>
                                    <div className="font-cute text-espresso text-sm">{order.id}</div>
                                    <div className="font-soft text-[10px] text-coffee/50">{order.time}</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs font-bold text-latte group-hover:text-coffee transition-colors">{order.status}</div>
                                    <div className="text-[9px] text-coffee/40">{order.items}</div>
                                </div>
                            </motion.div>
                        ))}

                        {/* Empty Slot Placeholder */}
                        <div className="border-2 border-dashed border-latte/20 rounded-xl p-4 flex flex-col items-center justify-center opacity-50 min-h-[80px]">
                            <span className="text-2xl mb-1">📷</span>
                            <span className="font-soft text-[10px] text-latte uppercase tracking-wide">Waiting for you...</span>
                        </div>
                    </div>

                    {/* Footer / Total */}
                    <div className="mt-auto bg-coffee/5 rounded-xl p-3 flex justify-between items-center border border-latte/10">
                        <span className="font-soft text-[10px] text-coffee/60 uppercase tracking-wider">Total Served</span>
                        <span className="font-cute text-lg text-coffee">1,248</span>
                    </div>

                    {/* Decorative Receipt Cutout Bottom */}
                    <div className="absolute bottom-0 left-0 w-full h-[4px] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMTBMMTAgMEwyMCAxMFoiIGZpbGw9IiNmZmYiLz48L3N2Zz4=')] opacity-80 pointer-events-none"></div>
                </div>
            </div>
        </div>
    );
};

export default GallerySidebar;
