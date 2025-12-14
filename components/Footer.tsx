export function Footer() {
    return (
        <footer className="border-t border-white/5 bg-slate-950 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mb-4">
                            CampusHub
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Platform informasi kegiatan kampus terintegrasi. Temukan, ikuti, dan kembangkan potensimu melalui berbagai acara bermanfaat.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Platform</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Jelajahi Event</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Kategori</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Partner Kami</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Untuk Penyelenggara</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Dukungan</h4>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Pusat Bantuan</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Syarat & Ketentuan</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Kebijakan Privasi</a></li>
                            <li><a href="#" className="hover:text-indigo-400 transition-colors">Kontak Kami</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Berlangganan</h4>
                        <p className="text-slate-400 text-sm mb-4">Dapatkan info event terbaru setiap minggu.</p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Email anda"
                                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 w-full"
                            />
                            <button className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors">
                                Kirim
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-slate-500 text-sm">
                        © 2024 Campus Event Hub. Dibuat oleh Mahasiswa Informatika.
                    </p>
                    <div className="flex gap-6 text-slate-400">
                        {/* Social Icons Placeholder */}
                        {/* Simply using text for now or could use icons if imported */}
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
