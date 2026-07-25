"use client";

import { CylinderCarousel } from "@/components/ui/cylinder-carousel";

const galleryImages = [
    { src: "/gallery/sehati-dashboard.jpg", alt: "Dokumentasi build SEHATI" },
    { src: "/gallery/personal-01.jpg", alt: "Foto pribadi" },
    { src: "/gallery/trj-barbershop-ui.jpg", alt: "Dokumentasi TRJ Barbershop" },
    { src: "/gallery/personal-02.jpg", alt: "Foto pribadi" },
    { src: "/gallery/egampong-screen.jpg", alt: "Dokumentasi E-Gampong" },
    { src: "/gallery/personal-03.jpg", alt: "Foto pribadi" },
    { src: "/gallery/magang-pln.jpg", alt: "Dokumentasi magang PLN UID Aceh" },
    { src: "/gallery/personal-04.jpg", alt: "Foto pribadi" },
];

export default function DocumentationSection() {
    return (
        <section
            id="documentation"
            className="chapter relative overflow-hidden bg-gradient-to-br from-[#080808] via-[#101010] to-[#261005] py-24 text-paper"
        >
            <div className="relative z-10 px-6 md:px-16">
                <span className="font-body text-xs uppercase tracking-[0.3em] text-paper/50">
                    Behind The Lens
                </span>
                <h2 className="display-type mt-4 text-[13vw] md:text-[7vw]">
                    Documentation
                    <br />
                    &amp; Moments
                </h2>
                <p className="mt-4 max-w-md font-body text-sm text-paper/50">
                    Sekumpulan dokumentasi project dan momen personal — arsip visual
                    selama proses membangun dan belajar.
                </p>
            </div>

            {/* Full-bleed wrapper — keluar dari padding section supaya carousel penuh ujung ke ujung */}
            <div className="relative z-10 mt-16 left-1/2 w-screen -translate-x-1/2">
                <CylinderCarousel
                    images={galleryImages}
                    cardWidth={420}
                    animationDuration={40}
                    className="min-h-[600px]"
                    cardClassName="border border-paper/10 shadow-lg"
                />
            </div>
        </section>
    );
}