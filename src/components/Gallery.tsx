import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

/**
 * Geração dinâmica das 47 imagens (.webp).
 */
const INITIAL_IMAGES = Array.from({ length: 47 }, (_, i) => ({
    id: i + 1,
    src: `/${i + 1}.webp`,
    title: `Peça ${(i + 1).toString().padStart(2, '0')}`
}));

export const Gallery = () => {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [images, setImages] = useState<typeof INITIAL_IMAGES>([]);

    useEffect(() => {
        // Embaralha apenas uma vez no carregamento
        const shuffleImages = () => {
            const shuffled = [...INITIAL_IMAGES];
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
            setImages(shuffled);
        };
        shuffleImages();
    }, []);

    if (images.length === 0) return <div className="min-h-screen bg-stone-100" />;

    return (
        <section className="w-full bg-stone-100 pt-4 md:pt-12 lg:pt-16 pb-12 md:pb-24">
            {/* Largura Total: Removido paddings laterais do container grid */}
            <div className="w-full">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-12 lg:gap-16">
                    {images.map((image, index) => (
                        <GalleryItem
                            key={`${image.id}-${index}`}
                            image={image}
                            priority={index < 4} // Prioriza apenas o topo visível
                            onSelect={() => setSelectedId(image.id)}
                        />
                    ))}
                </div>
            </div>

            {/* Lightbox Minimalista e Gigante */}
            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-stone-100/98 backdrop-blur-3xl flex items-center justify-center p-2 md:p-12 cursor-zoom-out"
                        onClick={() => setSelectedId(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.98, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.98, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="relative w-full h-full flex items-center justify-center"
                        >
                            <img
                                src={INITIAL_IMAGES.find(i => i.id === selectedId)?.src}
                                alt="Full view"
                                className="max-w-full max-h-full object-contain"
                                decoding="async"
                            />

                            <div className="absolute top-6 left-6 right-6 flex justify-between items-center pointer-events-none">
                                <span className="text-[10px] tracking-[0.4em] uppercase text-stone-900 opacity-60 font-light">
                                    {INITIAL_IMAGES.find(i => i.id === selectedId)?.title}
                                </span>
                                <button className="pointer-events-auto text-stone-900 hover:text-stone-500 transition-colors text-xs font-light">
                                    [ FECHAR ]
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

const GalleryItem = ({ image, onSelect, priority }: { image: any, onSelect: () => void, priority: boolean }) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [isInView, setIsInView] = useState(priority); // Se for prioridade, assume que renderiza direto
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (priority) return; // Se for prioridade, não precisa de observer

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '400px' }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, [priority]);

    return (
        <motion.div
            ref={containerRef}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative aspect-[3/4] overflow-hidden group cursor-pointer bg-stone-200"
            onClick={onSelect}
        >
            {/* Esqueleto visível até a imagem terminar de carregar */}
            {!isLoaded && (
                <div className="absolute inset-0 bg-stone-200 animate-pulse" />
            )}

            {isInView && (
                <img
                    src={image.src}
                    alt={image.title}
                    decoding="async"
                    onLoad={() => setIsLoaded(true)}
                    className={`w-full h-full object-cover transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                    loading={priority ? "eager" : "lazy"}
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1519750783826-e2420f4d687f?q=80&w=400&auto=format&fit=crop`;
                        setIsLoaded(true);
                    }}
                />
            )}

            <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/5 transition-colors duration-300 hidden md:block" />
        </motion.div>
    );
};
