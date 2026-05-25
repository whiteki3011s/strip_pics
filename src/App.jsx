import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from './components/Loader';
import CameraStudio from './components/CameraStudio';
import PhotoTemplate from './components/PhotoTemplate';
import GallerySidebar from './components/GallerySidebar';

const App = () => {
  const [loading, setLoading] = useState(true);
  const [photos, setPhotos] = useState([]);
  const [isShooting, setIsShooting] = useState(false);

  useEffect(() => {
    // Cute initial load
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handlePhotoTaken = (photo) => {
    setPhotos(prev => [...prev, photo]);
  };

  const handleComplete = () => {
    setIsShooting(false);
  };

  const handleRetake = () => {
    setPhotos([]);
    setIsShooting(false);
  };

  const startPhotoBooth = () => {
    setPhotos([]);
    setIsShooting(true);
  };

  return (
    <div className="relative w-full min-h-screen bg-cream flex flex-col font-soft overflow-x-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 opacity-20 animate-wiggle pointer-events-none fixed">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M44.5 56C44.5 56 61 24.5 98.5 40C136 55.5 137.5 96.5 137.5 96.5" stroke="#8D7B68" strokeWidth="8" strokeLinecap="round" />
        </svg>
      </div>
      <div className="absolute bottom-[-50px] right-[-50px] w-64 h-64 bg-latte/30 rounded-full blur-[60px] animate-float pointer-events-none fixed" />
      <div className="absolute top-1/2 left-[-100px] w-48 h-48 bg-coffee/10 rounded-full blur-[80px] pointer-events-none fixed" />

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            className="fixed inset-0 z-50 flex items-center justify-center bg-cream"
            exit={{ opacity: 0 }}
          >
            <Loader />
          </motion.div>
        ) : (
          <motion.main
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 relative z-10 flex flex-col w-full"
          >
            {/* Cute Header */}
            <header className="w-full h-auto py-6 flex-shrink-0 flex justify-between items-center px-4 md:px-8 z-20">
              <div className="flex items-center gap-3 glass-panel px-4 py-2">
                <div className="text-2xl animate-spin-slow">
                  🥯
                </div>
                <h1 className="font-cute text-2xl text-espresso tracking-tight">
                  BagelBooth
                </h1>
              </div>
              <div className="hidden md:flex gap-4">
                <div className="px-4 py-1 rounded-full bg-white/50 text-xs font-bold text-coffee border border-latte">
                  v1.0 BETA
                </div>
              </div>
            </header>

            {/* Main Stage: Booth Area */}
            <section className="w-full max-w-[1700px] mx-auto grid grid-cols-1 lg:grid-cols-[350px_1fr_350px] gap-8 px-4 md:px-6 mb-24">

              {/* Left Panel: Recent Orders */}
              <div className="hidden lg:block h-auto animate-slide-right">
                <GallerySidebar />
              </div>

              {/* Center Panel: Booth */}
              <div className="flex flex-col items-center justify-center min-h-full gap-4">
                <AnimatePresence mode="wait">
                  {photos.length < 4 ? (
                    <motion.div
                      key="camera"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="w-full max-w-2xl flex flex-col items-center justify-center p-4 bg-white/40 backdrop-blur-sm rounded-[40px] border border-white shadow-soft"
                    >
                      <CameraStudio
                        onPhotoTaken={handlePhotoTaken}
                        onComplete={handleComplete}
                        isShooting={isShooting}
                        currentCount={photos.length}
                        onStart={startPhotoBooth}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="template"
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="w-full flex items-center justify-center pb-20"
                    >
                      <PhotoTemplate
                        photos={photos}
                        onRetake={handleRetake}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right Panel: Info/Instructions */}
              <div className="hidden lg:flex flex-col gap-4 h-[600px] py-4 animate-slide-left">
                <div className="bg-white/90 backdrop-blur-sm border-2 border-latte shadow-card rounded-3xl p-1 flex-1 flex flex-col w-full rotate-1 hover:rotate-0 transition-transform duration-300 ease-out will-change-transform">
                  {/* Inner Border for Menu Look */}
                  <div className="flex-1 border-2 border-dashed border-latte/50 rounded-[20px] p-5 flex flex-col gap-5">

                    <div className="text-center border-b-2 border-dotted border-latte/50 pb-4">
                      <h3 className="font-cute text-2xl text-coffee tracking-tight">MENU</h3>
                      <p className="font-soft text-[10px] text-coffee/60 uppercase tracking-[0.2em] mt-1">Photo Booth Special</p>
                    </div>

                    <ul className="flex-col gap-4 flex leading-relaxed">
                      {[
                        { step: 1, title: 'Strike a Pose', desc: 'Get ready to shine! 4 shots total.', color: 'text-soft-pink bg-soft-pink/20' },
                        { step: 2, title: 'Wait for Count', desc: '3... 2... 1... SMILE!', color: 'text-pastel-blue bg-pastel-blue/20' },
                        { step: 3, title: 'Filters & Fun', desc: "Choose 'Latte' or 'Mocha' vibes.", color: 'text-mint bg-mint/20' },
                        { step: 4, title: 'Collect Order', desc: 'Download your fresh strip!', color: 'text-lavender bg-lavender/20' }
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-4 group cursor-default">
                          <div className={`w-8 h-8 rounded-full ${item.color} flex items-center justify-center text-sm font-bold group-hover:scale-110 transition-transform`}>
                            {item.step}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-cute text-sm text-espresso">{item.title}</h4>
                            <p className="font-soft text-xs text-coffee/60 leading-tight mt-1">{item.desc}</p>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto bg-cream/50 rounded-xl p-4 border border-latte/20 text-center relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-soft-pink/20 to-transparent"></div>
                      <div className="font-cute text-sm text-coffee mb-1">Daily Special</div>
                      <p className="text-[10px] text-coffee/70 italic">
                        "You look absolutely dough-lightful today!" 🥯
                      </p>
                    </div>

                  </div>
                </div>
              </div>
            </section>

            {/* Info Section / Footer */}
            <div className="w-full max-w-[1700px] mx-auto px-4 md:px-6 pb-20 pt-10">
              <div className="bg-white/80 backdrop-blur-md rounded-[40px] p-8 md:p-12 border border-white shadow-soft relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-soft-pink via-peach to-pastel-blue opacity-50"></div>

                <h2 className="font-cute text-3xl md:text-4xl text-coffee text-center mb-12">
                  Our Secret Recipe 🧁
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-2xl bg-cream flex items-center justify-center text-3xl mb-4 shadow-sm rotate-3 hover:rotate-0 transition-transform duration-300">
                      ✨
                    </div>
                    <h3 className="font-cute text-xl text-espresso mb-3">Fresh Pixels</h3>
                    <p className="font-soft text-sm text-coffee/70 leading-relaxed">
                      We knead every pixel with care, ensuring your photos come out crisp, warm, and ready to share. No stale memories here!
                    </p>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-2xl bg-cream flex items-center justify-center text-3xl mb-4 shadow-sm -rotate-2 hover:rotate-0 transition-transform duration-300">
                      🎞️
                    </div>
                    <h3 className="font-cute text-xl text-espresso mb-3">Vintage Blend</h3>
                    <p className="font-soft text-sm text-coffee/70 leading-relaxed">
                      Our filters are brewed slowly for that perfect nostalgic taste. A hint of grain, a dash of warmth, and a lot of love.
                    </p>
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-2xl bg-cream flex items-center justify-center text-3xl mb-4 shadow-sm rotate-2 hover:rotate-0 transition-transform duration-300">
                      💝
                    </div>
                    <h3 className="font-cute text-xl text-espresso mb-3">Made for You</h3>
                    <p className="font-soft text-sm text-coffee/70 leading-relaxed">
                      Whether solo or with friends, BagelBooth is designed to capture your sweetest moments. Best served with a smile.
                    </p>
                  </div>
                </div>

                {/* Daily Specials / Filter Menu */}
                <div className="mt-20 mb-20">
                  <h2 className="font-cute text-3xl md:text-3xl text-coffee text-center mb-10">
                    Today's Menu 📜
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                      { name: 'House Blend', desc: 'Classic & Clean', color: 'bg-sepia/20' },
                      { name: 'Mocha Mood', desc: 'Rich & Warm', color: 'bg-coffee/20' },
                      { name: 'Latte Art', desc: 'Soft & Milky', color: 'bg-cream' },
                      { name: 'Iced Glaze', desc: 'Cool & Crisp', color: 'bg-blue-100/50' }
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ y: -5 }}
                        className={`p-6 rounded-3xl ${item.color} border border-white/50 backdrop-blur-sm text-center`}
                      >
                        <div className="font-cute text-lg text-espresso mb-1">{item.name}</div>
                        <div className="font-soft text-xs text-coffee/60">{item.desc}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Wall of Fame */}
                <div className="mt-20 mb-20">
                  <h2 className="font-cute text-3xl md:text-3xl text-coffee text-center mb-10">
                    Wall of Fame 📸
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { name: 'Sarah & Tom', quote: '"Best date spot ever! The filters are so cute!"', sticker: '🥯' },
                      { name: 'The Coding Crew', quote: '"Finally a booth that makes us look awake!"', sticker: '☕' },
                      { name: 'Luna the Cat', quote: '"Meow meow meow. (Approved!)"', sticker: '🐱' }
                    ].map((review, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ rotate: i % 2 === 0 ? 2 : -2 }}
                        className="bg-white/60 p-6 rounded-2xl shadow-sm border border-white relative"
                      >
                        <div className="absolute -top-3 -right-3 text-4xl filter drop-shadow-md">{review.sticker}</div>
                        <p className="font-soft text-sm text-coffee/80 italic mb-4 leading-relaxed">{review.quote}</p>
                        <div className="font-cute text-xs text-latte uppercase tracking-wider">- {review.name}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="mt-16 pt-8 border-t border-latte/10 text-center">
                  <p className="font-cute text-lg text-coffee mb-2">BagelBooth v1.0</p>
                  <p className="font-soft text-xs text-coffee/40">
                    Baked with ❤️ by the Cenamatic Team • © 2024
                  </p>
                </div>
              </div>
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
