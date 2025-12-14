"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { events } from "@/app/data/events";
// Wait, I named the export 'events' in previous step.

import { ArrowLeft, Calendar, Clock, MapPin, Share2, Ticket, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function EventDetail() {
    const params = useParams();
    const event = events.find((e) => e.id === params.id);

    if (!event) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Event Tidak Ditemukan</h1>
                    <Link href="/" className="text-indigo-400 hover:underline">
                        Kembali ke Beranda
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-slate-950 text-slate-50">
            <Navbar />

            {/* Hero Banner */}
            <div className="relative h-[60vh] w-full overflow-hidden">
                <Image
                    src={event.imageSrc}
                    alt={event.title}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />

                <div className="absolute inset-0 container mx-auto px-6 flex flex-col justify-end pb-12">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-slate-300 hover:text-white mb-6 transition-colors w-fit px-4 py-2 rounded-full bg-black/20 backdrop-blur-md border border-white/10"
                    >
                        <ArrowLeft className="w-4 h-4" /> Kembali
                    </Link>

                    <div className="flex flex-wrap gap-3 mb-4">
                        <span className="px-3 py-1 rounded-full bg-indigo-600/90 text-xs font-bold text-white uppercase tracking-wider">
                            {event.category}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-white border border-white/20">
                            {event.price}
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight max-w-4xl">
                        {event.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-6 text-slate-300 text-sm md:text-base">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-indigo-400" />
                            <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-indigo-400" />
                            <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-indigo-400" />
                            <span>{event.location}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">

                        {/* Description */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                                <span className="w-8 h-1 bg-indigo-500 rounded-full" /> Deskripsi Event
                            </h2>
                            <p className="text-slate-400 leading-relaxed text-lg">
                                {event.description}
                            </p>
                        </section>

                        {/* Speakers */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                                <span className="w-8 h-1 bg-indigo-500 rounded-full" /> Pembicara
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {event.speakers.map((speaker, idx) => (
                                    <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-indigo-500/30 transition-all">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white text-lg shadow-lg">
                                            {speaker.avatar}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white">{speaker.name}</h4>
                                            <p className="text-indigo-300 text-sm">{speaker.role}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Schedule */}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                                <span className="w-8 h-1 bg-indigo-500 rounded-full" /> Rundown Acara
                            </h2>
                            <div className="space-y-4 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
                                {event.schedule.map((item, idx) => (
                                    <div key={idx} className="flex gap-6 relative">
                                        <div className="w-10 h-10 rounded-full bg-slate-900 border-2 border-indigo-500 z-10 flex items-center justify-center shrink-0">
                                            <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                                        </div>
                                        <div className="pt-2">
                                            <span className="text-indigo-400 font-mono text-sm font-bold block mb-1">{item.time}</span>
                                            <h4 className="text-white font-medium">{item.activity}</h4>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 space-y-6">
                            {/* Action Card */}
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
                                <div className="mb-6 pb-6 border-b border-white/5">
                                    <span className="text-slate-400 text-sm">Harga Tiket</span>
                                    <div className="text-3xl font-bold text-white mt-1">{event.price}</div>
                                </div>

                                <button className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-lg shadow-xl shadow-indigo-600/20 mb-3 transition-all transform hover:scale-[1.02]">
                                    Daftar Sekarang
                                </button>
                                <p className="text-xs text-center text-slate-500 mb-6">
                                    *Slot terbatas. Segera amankan kursimu.
                                </p>

                                <button className="w-full py-3 rounded-xl border border-white/10 hover:bg-white/5 text-slate-300 font-medium flex items-center justify-center gap-2 transition-colors">
                                    <Share2 className="w-4 h-4" /> Bagikan Event
                                </button>
                            </div>

                            {/* Organizer Info */}
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                                    <Users className="w-4 h-4 text-indigo-400" /> Diselenggarakan oleh
                                </h3>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-indigo-900/50 flex items-center justify-center">
                                        <span className="font-bold text-indigo-300">HM</span>
                                    </div>
                                    <div>
                                        <div className="text-white font-medium">Himpunan Mahasiswa</div>
                                        <div className="text-xs text-slate-400">Informatika</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
