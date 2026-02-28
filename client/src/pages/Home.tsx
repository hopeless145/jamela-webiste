import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useItems, type Item } from "@/hooks/use-items";
import { Navbar } from "@/components/Navbar";
import { FallingCherries } from "@/components/FallingCherries";
import { MusicPlayer } from "@/components/MusicPlayer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SectionHeading } from "@/components/SectionHeading";

// Helper animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

export default function Home() {
  const { data: items = [], isLoading } = useItems();
  const [selectedBand, setSelectedBand] = useState<Item | null>(null);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#ff4d6d]/20 border-t-[#ff4d6d] rounded-full animate-spin" />
      </div>
    );
  }

  const bands = items.filter(i => i.category === 'band');
  const foods = items.filter(i => i.category === 'food');
  const snacks = items.filter(i => i.category === 'snack');
  const games = items.filter(i => i.category === 'game');
  const gallery = items.filter(i => i.category === 'gallery');
  const letter = items.find(i => i.category === 'letter');

  return (
    <div className="relative min-h-screen text-white overflow-hidden pb-20">
      <FallingCherries />
      <MusicPlayer />
      <ScrollToTop />

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-20 flex flex-col gap-32">
        
        {/* HERO SECTION */}
        <section id="top" className="anchor-pad pt-10 text-center flex flex-col items-center justify-center min-h-[70vh]">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-6xl md:text-8xl lg:text-9xl mb-6 font-serif tracking-tight"
          >
            For <span className="text-[#ff4d6d] drop-shadow-[0_0_30px_rgba(255,77,109,0.5)] italic">Jamela</span>
          </motion.h1>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Navbar />
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="mt-12 text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-serif italic leading-relaxed"
          >
            ever since you came into my life everything changed. the world feels softer and warmer and i swear you made me feel like my heart finally found its place.
          </motion.p>
        </section>

        {/* MUSIC SECTION */}
        <section id="music" className="anchor-pad">
          <SectionHeading>Music</SectionHeading>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center text-lg text-white/80 max-w-2xl mx-auto mb-10 font-serif italic">
            your taste is legendary and i love how you feel music like it’s not just sound it’s a whole feeling. it makes everything hit deeper and i swear it makes me think of you without even trying.
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="paper-card">
            <div className="cherries"><div className="cherry"></div><div className="cherry"></div></div>
            
            <h3 id="bands" className="text-3xl font-serif text-center mb-8 anchor-pad">Your Favorite Bands</h3>
            
            <div className="flex flex-wrap justify-center gap-4">
              {bands.map((band) => (
                <button
                  key={band.id}
                  onClick={() => setSelectedBand(band)}
                  className="px-6 py-3 md:px-8 md:py-4 bg-white/5 border border-white/10 rounded-full hover:bg-[#ff4d6d]/20 hover:border-[#ff4d6d]/50 hover:-translate-y-1 transition-all duration-300 font-medium tracking-wide text-lg"
                >
                  {band.title}
                </button>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a href="#gallery" className="inline-block px-8 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors text-sm uppercase tracking-widest text-[#ff4d6d]">
                my favorite pics of you
              </a>
            </div>
          </motion.div>
        </section>

        {/* GALLERY SECTION */}
        <section id="gallery" className="anchor-pad">
          <SectionHeading>My Favorite Pictures of You</SectionHeading>
          <motion.div 
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="scrapbook-page flex justify-center items-center"
          >
            {gallery.map((pic, idx) => {
              // Creating a scattered polaroid effect
              const rotations = [-12, 8, -6, 15];
              const zIndexes = [10, 20, 15, 25];
              const positions = [
                { top: '5%', left: '10%' },
                { top: '15%', right: '10%' },
                { bottom: '10%', left: '20%' },
                { bottom: '5%', right: '15%' }
              ];
              const pos = positions[idx % positions.length];

              return (
                <div 
                  key={pic.id}
                  className="shot w-48 md:w-64 aspect-[3/4]"
                  style={{
                    ...pos,
                    transform: `rotate(${rotations[idx % rotations.length]}deg)`,
                    zIndex: zIndexes[idx % zIndexes.length]
                  }}
                >
                  {/* descriptive HTML comment before Unsplash URL */}
                  {/* scrapbook placeholder photo portrait */}
                  <img src={pic.imageUrl || ''} alt={pic.title} className="bg-gray-100" />
                  <div className="mt-3 text-center text-gray-800 font-serif italic text-sm">{pic.title}</div>
                </div>
              );
            })}
          </motion.div>
          <div className="text-center mt-12 relative z-50">
             <a href="#letter" className="inline-block px-8 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors text-sm uppercase tracking-widest text-[#ff4d6d]">
                a letter
             </a>
          </div>
        </section>

        {/* FOOD SECTION */}
        <section id="food" className="anchor-pad">
          <SectionHeading>Food</SectionHeading>
          
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="paper-card">
            <div className="cherries"><div className="cherry"></div><div className="cherry"></div></div>
            
            <p className="text-center font-serif italic text-lg text-white/80 mb-10 max-w-xl mx-auto">
              this is literally jamela’s favorites and i swear every time i think about these foods i can imagine you being happy and comfy and that alone makes me smile.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {foods.map((food, idx) => {
                const rots = [-3, 2, -1];
                return (
                  <div key={food.id} className="food-card group">
                    <div className="sparkles"></div>
                    <div className="food-badge">Jamela's Favorites</div>
                    <div className="flex items-center gap-3 text-2xl font-serif mt-2 mb-2">
                      <span className="text-3xl">{food.icon}</span>
                      <span>{food.title}</span>
                    </div>
                    
                    <div className="sticker" style={{ '--rot': `${rots[idx % rots.length]}deg` } as any}>
                      {/* realistic food placeholder */}
                      <img src={food.imageUrl || ''} alt={food.title} className="bg-white/10" />
                    </div>

                    <p className="text-sm text-white/70 mt-4 font-sans">{food.description}</p>
                    
                    {food.funFact && (
                      <p className="text-xs text-[#ff4d6d] font-serif italic mt-auto pt-4 shadow-[0_0_18px_rgba(255,77,109,0.18)]">
                        fun fact: {food.funFact}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <h3 className="text-3xl font-serif text-center mt-16 mb-8">Favorite Snacks</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {snacks.map(snack => (
                <div key={snack.id} className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
                  <h4 className="text-xl font-serif mb-3 flex items-center gap-2">
                    <span>{snack.icon}</span> {snack.title}
                  </h4>
                  <p className="text-sm text-white/70 mb-4">{snack.description}</p>
                  {snack.funFact && (
                    <p className="text-xs text-[#ff4d6d] font-serif italic">fun fact: {snack.funFact}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* GAMES SECTION */}
        <section id="games" className="anchor-pad">
          <SectionHeading>Games</SectionHeading>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="paper-card">
            <div className="space-y-10">
              {games.map(game => (
                <div key={game.id} className="border-b border-white/10 pb-10 last:border-0 last:pb-0">
                  <h3 className="text-2xl font-serif text-[#ffb3c1] mb-4">{game.title}</h3>
                  {game.imageUrl && (
                    <div className="sticker my-6 max-w-lg mx-auto">
                      <img src={game.imageUrl} alt={game.title} className="rounded-2xl border-4 border-white shadow-2xl" />
                    </div>
                  )}
                  <p className="text-white/80 leading-relaxed">{game.description}</p>
                  {game.funFact && (
                    <p className="text-sm text-[#ff4d6d] font-serif italic mt-3">fun fact: {game.funFact}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* BOOKS SECTION */}
        <section id="books" className="anchor-pad text-center">
          <SectionHeading>Books</SectionHeading>
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-xl text-white/80 font-serif italic max-w-2xl mx-auto">
            books feel deeper when i know you’d love them too. stories feel softer when i imagine reading next to you and hearing your thoughts about every little thing.
          </motion.p>
        </section>

        {/* LETTER SECTION */}
        <section id="letter" className="anchor-pad">
          <SectionHeading>A Letter To You</SectionHeading>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="paper-card bg-gradient-to-br from-white/10 to-transparent p-8 md:p-12">
            <div className="text-lg md:text-xl text-white/90 font-serif italic leading-loose whitespace-pre-wrap">
              {letter?.content}
            </div>
            <div className="mt-12 text-center">
              <a href="#top" className="inline-block px-8 py-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors text-sm uppercase tracking-widest text-white/70 hover:text-white">
                back to top
              </a>
            </div>
          </motion.div>
        </section>

      </main>

      <footer className="relative z-10 text-center py-8 border-t border-white/10 bg-gradient-to-b from-[#0a0a0e] to-[#07070a] text-white/50 text-sm font-sans">
        Made with love for Jamela
      </footer>

      {/* BAND PAGE OVERLAY */}
      <AnimatePresence>
        {selectedBand && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[2000] bg-black/80 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="max-w-2xl w-full paper-card !bg-black/40 !border-white/10">
              <h2 className="text-4xl md:text-6xl font-serif mb-6 bg-clip-text text-transparent bg-gradient-to-br from-[#ff4d6d] to-white">
                {selectedBand.title}
              </h2>
              <p className="text-lg text-white/80 leading-relaxed font-serif italic mb-8">
                {selectedBand.content}
              </p>
              {selectedBand.funFact && (
                <p className="text-[#ff4d6d] font-serif italic shadow-[0_0_18px_rgba(255,77,109,0.18)] mb-8">
                  fun fact: {selectedBand.funFact}
                </p>
              )}
              <button
                onClick={() => setSelectedBand(null)}
                className="px-8 py-3 rounded-full bg-white/5 border border-white/20 hover:border-[#ff4d6d]/80 hover:scale-105 transition-all backdrop-blur-md"
              >
                back
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
