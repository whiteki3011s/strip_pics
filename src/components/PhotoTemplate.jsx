import React, { useRef } from 'react';
import { Download, RefreshCcw } from 'lucide-react';
import { toJpeg } from 'html-to-image';
import clsx from 'clsx';

const PhotoTemplate = ({ photos, onRetake }) => {
    const templateRef = useRef(null);

    const handleDownload = async () => {
        if (templateRef.current) {
            const dataUrl = await toJpeg(templateRef.current, { quality: 0.95 });
            const link = document.createElement('a');
            link.download = 'bagel-booth-strip.jpeg';
            link.href = dataUrl;
            link.click();
        }
    };

    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-4">

            <div className="flex gap-4 mb-4">
                <button onClick={onRetake} className="btn-cute bg-white text-coffee hover:bg-white/80 flex items-center gap-2 border border-latte">
                    <RefreshCcw size={18} /> New Strip
                </button>
                <button onClick={handleDownload} className="btn-cute bg-coffee text-white hover:bg-espresso flex items-center gap-2">
                    <Download size={18} /> Save
                </button>
            </div>

            {/* The Photo Strip */}
            <div className="h-full max-h-[85vh] w-auto overflow-auto no-scrollbar shadow-card rounded-sm">
                <div
                    ref={templateRef}
                    className="w-[450px] min-h-full bg-cream p-6 flex flex-col gap-6 items-center border-[12px] border-white"
                >
                    {/* Header Graphic */}
                    <div className="text-3xl animate-bounce-slow">🥯</div>

                    {/* Photos */}
                    <div className="flex-1 w-full flex flex-col gap-4">
                        {photos.map((photo, index) => (
                            <div key={index} className="w-full aspect-[4/3] bg-latte/20 shadow-sm p-1 bg-white rotate-1">
                                <div className="w-full h-full overflow-hidden">
                                    <img
                                        src={photo.src}
                                        alt={`Pose ${index + 1}`}
                                        className={clsx("w-full h-full object-cover", photo.filterClass)}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="w-full text-center pb-4 pt-2">
                        <h2 className="font-cute text-2xl text-coffee tracking-tighter">BagelBooth</h2>
                        <p className="font-soft text-[10px] text-coffee/60 uppercase tracking-widest mt-1">
                            {new Date().toLocaleDateString()} • {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PhotoTemplate;
