import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        q: "¿Por qué mi recibo de luz llega tan alto?",
        a: "Puede deberse a fugas de corriente (cables viejos o dañados), electrodomésticos defectuosos o un mal balanceo de cargas en tu centro de carga. Realizamos un diagnóstico con equipos especiales para detectar la causa exacta.",
    },
    {
        q: "¿Tienen servicio de urgencia 24/7?",
        a: "Sí, atendemos urgencias eléctricas (cortos circuitos, falta de energía) y de plomería (fugas graves) en Mérida y zona metropolitana. Llámanos inmediatamente.",
    },
    {
        q: "¿Instalan paneles solares?",
        a: "Sí, diseñamos e instalamos sistemas fotovoltaicos a medida. Realizamos el trámite ante CFE y te entregamos un estudio de retorno de inversión para que sepas cuánto ahorrarás.",
    },
    {
        q: "¿El diagnóstico tiene costo?",
        a: "El diagnóstico inicial tiene un costo de recuperación que se abona al 100% si decides contratar el servicio de reparación o instalación con nosotros.",
    },
    {
        q: "¿Dan garantía por escrito?",
        a: "Absolutamente. Todos nuestros trabajos, desde una reparación de fuga hasta una instalación eléctrica completa, cuentan con garantía por escrito de mano de obra y materiales.",
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-32 bg-[#0f172a] text-white relative border-t border-white/5">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-20">
                    <p className="text-[#FF7F50] font-sans text-xs tracking-[0.4em] uppercase font-black mb-4">
                        Dudas Comunes
                    </p>
                    <h2 className="text-4xl md:text-6xl font-display tracking-widest uppercase">
                        Preguntas <span className="text-[#FF7F50]">Frecuentes</span>
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div key={i} className="border border-white/5 bg-[#1e293b]/50 hover:border-[#FF7F50]/30 transition-colors">
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="flex items-center justify-between w-full p-8 text-left transition-colors group"
                            >
                                <span className="text-lg font-sans font-bold tracking-wider uppercase group-hover:text-[#FF7F50] transition-colors pr-8">
                                    {faq.q}
                                </span>
                                <div className="text-[#FF7F50] bg-[#FF7F50]/10 p-2">
                                    {openIndex === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                </div>
                            </button>

                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-8 pt-0 text-zinc-400 font-sans font-light leading-relaxed border-t border-white/5 mt-2">
                                            {faq.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
