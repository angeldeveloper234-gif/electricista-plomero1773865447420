import { Hero, Gallery, Roadmap, Stats, Features, Testimonials, CTA, Contact, FAQ } from "@/components/sections";
import { CustomCursor } from "@/components/features/CustomCursor";
import { config } from "@/config";

export function Home() {
    const { features } = config;

    return (
        <main className="relative selection:bg-[#FF7F50] selection:text-white">
            <Hero />
            {features.showStats && <Stats />}
            <Features />
            <Roadmap />
            {features.showGallery && <Gallery />}
            {features.showTestimonials && <Testimonials />}
            <CTA />
            <Contact />
            {features.showFAQ && <FAQ />}

            <CustomCursor />
        </main>
    );
}
