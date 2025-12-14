"use client";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { EventCard } from "@/components/EventCard";
import { Footer } from "@/components/Footer";
import { ArrowRight, Code, Trophy, Users, Zap } from "lucide-react";
import { events } from "@/app/data/events";
export default function Home() {


  const categories = [
    { name: "Teknologi", icon: Code, color: "text-blue-400", bg: "bg-blue-400/10" },
    { name: "Bisnis", icon: Zap, color: "text-yellow-400", bg: "bg-yellow-400/10" },
    { name: "Seni", icon: Users, color: "text-purple-400", bg: "bg-purple-400/10" },
    { name: "Olahraga", icon: Trophy, color: "text-green-400", bg: "bg-green-400/10" },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <Hero />

      {/* Featured Events Section */}
      <section id="events" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Event <span className="text-indigo-400">Pilihan</span>
              </h2>
              <p className="text-slate-400 max-w-xl">
                Daftar kegiatan paling populer minggu ini yang tidak boleh kamu lewatkan.
              </p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-indigo-400 font-medium hover:text-indigo-300 transition-colors">
              Lihat Semua Event <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <EventCard key={index} {...event} />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <button className="inline-flex items-center gap-2 text-indigo-400 font-medium hover:text-indigo-300 transition-colors">
              Lihat Semua Event <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-24 bg-slate-900/30 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Jelajahi <span className="text-purple-400">Kategori</span>
            </h2>
            <p className="text-slate-400">
              Temukan event sesuai minat dan bakatmu.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-indigo-500/30 hover:bg-white/10 transition-all cursor-pointer text-center"
              >
                <div className={`w-14 h-14 mx-auto rounded-full ${cat.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <cat.icon className={`w-7 h-7 ${cat.color}`} />
                </div>
                <h3 className="font-bold text-white">{cat.name}</h3>
                <p className="text-xs text-slate-500 mt-1">12 Event Aktif</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-600/10" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 border border-white/10 rounded-3xl p-12 text-center md:text-left md:flex items-center justify-between gap-12 backdrop-blur-md">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-white mb-4">
                Punya Event Kampus Keren?
              </h2>
              <p className="text-indigo-200 text-lg">
                Publikasikan event organisasimu di sini dan jangkau lebih banyak peserta dari berbagai jurusan.
              </p>
            </div>
            <div className="mt-8 md:mt-0">
              <button className="px-8 py-4 rounded-full bg-white text-indigo-900 font-bold hover:bg-slate-200 transition-all hover:scale-105 shadow-xl shadow-indigo-900/20">
                Buat Event Sekarang
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
