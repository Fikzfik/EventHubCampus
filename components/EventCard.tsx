"use client";

import { Calendar, MapPin, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

import Link from "next/link";

interface EventProps {
    id: string;
    title: string;
    category: string;
    date: string;
    location: string;
    imageSrc: string;
    price?: string;
    delay?: number;
}

export function EventCard({ id, title, category, date, location, imageSrc, price, delay = 0 }: EventProps) {
    return (
        <Link href={`/events/${id}`} className="block h-full cursor-pointer">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: delay }}
                className="group relative bg-slate-900/40 border border-white/5 rounded-3xl overflow-hidden hover:border-white/10 transition-all hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col h-full"
            >
                {/* Image Container */}
                <div className="h-48 w-full relative overflow-hidden">
                    <Image
                        src={imageSrc}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80" />

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-xs font-medium text-white z-10">
                        {category}
                    </div>

                    {/* Price Badge */}
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-indigo-600/90 backdrop-blur-md text-xs font-bold text-white z-10">
                        {price || "Gratis"}
                    </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-indigo-400 text-sm font-medium mb-3">
                        <Calendar className="w-4 h-4" />
                        <span>{date}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-indigo-300 transition-colors">
                        {title}
                    </h3>

                    <div className="flex items-center gap-2 text-slate-400 text-sm mb-6">
                        <MapPin className="w-4 h-4" />
                        <span className="truncate">{location}</span>
                    </div>

                    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                        <span className="text-sm text-slate-500 group-hover:text-slate-300 transition-colors">
                            Lihat Detail
                        </span>
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                            <ArrowUpRight className="w-4 h-4" />
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
