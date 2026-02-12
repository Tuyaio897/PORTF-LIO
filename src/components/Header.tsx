import { motion } from 'framer-motion';

export const Header = () => {
    return (
        <header className="w-full bg-stone-100">
            {/* Faixa do Título: Sutil e compacta */}
            <div className="py-6 md:py-8 text-center border-b border-stone-200">
                <motion.h1
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="title-doha text-xl md:text-2xl text-stone-900"
                >
                    Pele & Pedra
                </motion.h1>
            </div>

            {/* Área do Vídeo: Mais baixa e centralizada */}
            <div className="relative w-full aspect-[3/4] md:h-[65vh] bg-stone-900 overflow-hidden">
                {/* Vídeo Mobile */}
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover opacity-80 md:hidden"
                    poster="https://images.unsplash.com/photo-1519750783826-e2420f4d687f?q=80&w=2000"
                >
                    <source src="/hero-video-mobile.mp4" type="video/mp4" />
                </video>

                {/* Vídeo Desktop */}
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover opacity-80 hidden md:block"
                    poster="https://images.unsplash.com/photo-1519750783826-e2420f4d687f?q=80&w=2000"
                >
                    <source src="/hero-video-desktop.mp4" type="video/mp4" />
                </video>

                {/* Sobreposição sutil */}
                <div className="absolute inset-0 bg-black/10"></div>

                {/* Indicador de scroll sutil */}
                <motion.div
                    animate={{ opacity: [0.1, 0.3, 0.1] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none"
                >
                    <div className="w-[1px] h-8 bg-white/40 mx-auto"></div>
                </motion.div>
            </div>
        </header>
    );
};



