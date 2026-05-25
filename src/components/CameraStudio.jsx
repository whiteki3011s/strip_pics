import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const FILTERS = [
    { id: 'normal', name: 'Natural', class: '' },
    { id: 'mocha', name: 'Mocha', class: 'sepia-[.4] contrast-85 brightness-105' },
    { id: 'latte', name: 'Latte', class: 'sepia-[.2] contrast-90 brightness-115 saturate-85' },
    { id: 'cocoa', name: 'Cocoa', class: 'grayscale contrast-110 brightness-95' },
    { id: 'warm', name: 'Warm', class: 'contrast-95 brightness-105 saturate-110' },
];

const CameraStudio = ({ onPhotoTaken, onComplete, isShooting, currentCount, onStart }) => {
    const webcamRef = useRef(null);
    const [selectedFilter, setSelectedFilter] = useState(FILTERS[0]);
    const [timer, setTimer] = useState(null);

    // Countdown logic handled by useEffect when isShooting is true
    React.useEffect(() => {
        if (!isShooting) {
            setTimer(null);
            return;
        }

        let count = 3;
        setTimer(count);

        const countdownInterval = setInterval(() => {
            count -= 1;
            if (count > 0) {
                setTimer(count);
            } else {
                // Snap!
                setTimer("SMILE!");
                const imageSrc = webcamRef.current.getScreenshot();

                // Small delay to show the "CHEESE" message
                setTimeout(() => {
                    // Pass object with src and filter class
                    onPhotoTaken({
                        src: imageSrc,
                        filterClass: selectedFilter.class
                    });
                }, 500);

                clearInterval(countdownInterval);
            }
        }, 1000);

        return () => clearInterval(countdownInterval);
    }, [isShooting, currentCount, onPhotoTaken, selectedFilter]);

    return (
        <div className="flex flex-col items-center justify-center h-full w-full max-w-4xl mx-auto gap-6">

            {/* Main Viewfinder Area */}
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-card border-[6px] border-white bg-white">
                <Webcam
                    audio={false}
                    ref={webcamRef}
                    screenshotFormat="image/jpeg"
                    className={clsx(
                        "w-full h-full object-cover mirror-x",
                        selectedFilter.class
                    )}
                    videoConstraints={{
                        width: 1280,
                        height: 960,
                        facingMode: "user"
                    }}
                />

                {/* Countdown Overlay */}
                <AnimatePresence>
                    {isShooting && timer && (
                        <motion.div
                            key={timer}
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 1.5, opacity: 0 }}
                            className="absolute inset-0 flex items-center justify-center pointer-events-none"
                        >
                            <span className="font-cute text-8xl text-cream drop-shadow-lg stroke-text">
                                {timer}
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Photo Strip Preview Overlay (Optional - showing progress dots) */}
                <div className="absolute bottom-4 left-0 w-full flex justify-center gap-2">
                    {[...Array(4)].map((_, i) => (
                        <div
                            key={i}
                            className={clsx(
                                "w-3 h-3 rounded-full transition-colors shadow-sm",
                                i < currentCount ? "bg-coffee" : "bg-white/70"
                            )}
                        />
                    ))}
                </div>
            </div>

            {/* Controls */}
            {!isShooting && (
                <div className="w-full flex flex-col items-center gap-6 animate-slide-up">
                    <div className="flex flex-wrap justify-center gap-3">
                        {FILTERS.map((filter) => (
                            <button
                                key={filter.id}
                                onClick={() => setSelectedFilter(filter)}
                                className={clsx(
                                    "px-4 py-2 rounded-full font-soft text-sm transition-all border-2",
                                    selectedFilter.id === filter.id
                                        ? "bg-coffee text-white border-coffee shadow-soft"
                                        : "bg-white text-coffee border-latte hover:border-coffee"
                                )}
                            >
                                {filter.name}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={onStart}
                        className="btn-cute bg-coffee text-white text-xl px-12 py-4 shadow-card hover:bg-espresso"
                    >
                        START BOOTH
                    </button>
                </div>
            )}

            {isShooting && (
                <div className="text-center font-cute text-coffee text-lg animate-pulse">
                    Pose {currentCount + 1}/4
                </div>
            )}
        </div>
    );
};

export default CameraStudio;
