import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-cream text-coffee">
            <div className="flex flex-col items-center gap-6">
                <motion.div
                    className="text-7xl"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                    🥯
                </motion.div>
                <div className="font-cute text-2xl tracking-tight text-espresso/70">
                    warming up...
                </div>
            </div>
        </div>
    );
};

export default Loader;
