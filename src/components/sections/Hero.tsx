import { motion } from "framer-motion";
import { ArrowRight, MapPin, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

export function Hero() {
    const { dynamicContent, branding } = config;
    const { specialization, city, localAnchor, stats } = dynamicContent;

    return (
        <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#0f172a]">
            {/* Hero Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2000&auto=format&fit=crop"
                    alt="Ingeniero Electricista y Plomero"
                    className="w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/90 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent" />
                <div className="texture-overlay" />
            </div>

            {/* Orange accent glow */}
            <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF7F50]/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="flex items-center gap-4 mb-8">
                        <div className="h-[2px] w-12 bg-[#FF7F50]"></div>
                        <p className="text-[#FF7F50] font-sans text-sm tracking-[0.3em] uppercase font-bold active-badge">
                            {branding.logo} — {branding.trade}
                        </p>
                    </div>

                    <div className="font-display leading-none mb-10">
                        <h1 className="flex flex-col gap-2">
                            <span className="block text-zinc-400 text-xl md:text-3xl tracking-[0.15em] uppercase font-sans font-light">
                                {specialization.hook}
                            </span>
                            <span className="block text-white text-[56px] md:text-[110px] tracking-wide uppercase leading-[0.9] font-bold">
                                ¿TU RECIBO DE LUZ
                            </span>
                            <span className="block text-[#FF7F50] text-[56px] md:text-[110px] tracking-wide uppercase leading-[0.9] md:ml-20">
                                LLEGÓ MUY ALTO?
                            </span>
                        </h1>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="max-w-2xl mb-12"
                >
                    <p className="text-lg md:text-2xl text-zinc-300 font-sans font-light leading-relaxed border-l-4 border-[#FF7F50] pl-8">
                        Resolvemos fugas de corriente, balanceo de cargas y urgencias de plomería en <span className="text-white font-medium">{city}</span>. 
                        Servicio profesional 24/7 con garantía.
                    </p>

                    <div className="mt-8 flex items-center gap-4 text-zinc-400 font-sans text-sm">
                        <MapPin size={16} className="text-[#FF7F50]" />
                        <span>{localAnchor}, {city}</span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex flex-col sm:flex-row gap-6 items-start sm:items-center"
                >
                    <Button
                        size="lg"
                        className="bg-[#FF7F50] text-white hover:bg-[#ff6b35] rounded-none px-12 py-8 text-sm tracking-widest uppercase font-black shadow-[0_20px_40px_-15px_rgba(255,127,80,0.3)] group transition-all duration-500"
                        onClick={() => window.location.href = '#contact'}
                    >
                        SOLICITAR DIAGNÓSTICO
                        <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </Button>

                    <div className="flex items-center gap-3 text-xs text-[#FF7F50] uppercase tracking-widest font-black sm:ml-6 border border-[#FF7F50]/30 px-4 py-2 bg-[#FF7F50]/5">
                        <ShieldCheck size={14} />
                        <span>Ingeniero Certificado</span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mt-24 flex flex-wrap gap-12 border-t border-white/10 pt-8"
                >
                    <div className="flex items-center gap-4">
                        <Zap className="text-[#FF7F50] w-8 h-8" />
                        <div>
                            <span className="block text-3xl font-display text-white">{stats.projectsDone}+</span>
                            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Servicios</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <ShieldCheck className="text-[#FF7F50] w-8 h-8" />
                        <div>
                            <span className="block text-3xl font-display text-white">{stats.experienceYears} Años</span>
                            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Experiencia</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
