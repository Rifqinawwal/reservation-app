import { Head, Link } from "@inertiajs/react";
import { motion } from "framer-motion";

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    return (
        <>
            <Head title="Welcome" />
            <div className="bg-gray-50 text-black/50 dark:bg-black dark:text-white/50">
                <div className="relative flex min-h-screen flex-col items-center selection:bg-[#FF2D20] selection:text-white">
                    {/* NAVIGASI BARU
                        Ini menggantikan <header> bawaan Laravel.
                        Sudah berisi Logo, Menu Tengah, dan Auth.
                    */}
                    <nav className="w-full bg-white dark:bg-zinc-900 shadow-md">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="flex justify-between h-16">
                                {/* Kiri: Logo */}
                                <div className="flex items-center">
                                    <p className="font-bold text-black dark:text-white">
                                        Logo Reservasi
                                    </p>
                                </div>

                                {/* Menu Tengah */}
                                <div className="hidden sm:flex sm:items-center sm:space-x-8">
                                    <Link
                                        href="#"
                                        className="inline-flex items-center px-1 pt-1 border-b-2 border-indigo-400 text-sm font-medium leading-5 text-gray-900 dark:text-white focus:outline-none focus:border-indigo-700 transition"
                                    >
                                        Home
                                    </Link>
                                    <Link
                                        href="#"
                                        className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium leading-5 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 focus:outline-none focus:text-gray-700 focus:border-gray-300 transition"
                                    >
                                        Layanan
                                    </Link>
                                    <Link
                                        href="#"
                                        className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium leading-5 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 focus:outline-none focus:text-gray-700 focus:border-gray-300 transition"
                                    >
                                        Tentang Kami
                                    </Link>
                                </div>

                                {/* Kanan: Login/Register */}
                                <div className="flex items-center">
                                    {auth.user ? (
                                        <Link
                                            href={route("dashboard")}
                                            className="rounded-md px-3 py-2 text-black ring-1 ring-transparent transition hover:text-black/70 focus:outline-none focus-visible:ring-[#FF2D20] dark:text-white dark:hover:text-white/80 dark:focus-visible:ring-white"
                                        >
                                            Dashboard
                                        </Link>
                                    ) : (
                                        <>
                                            <Link
                                                href={route("login")}
                                                className="rounded-md px-3 py-2 text-black ring-1 ring-transparent transition hover:text-black/70 focus:outline-none focus-visible:ring-[#FF2D20] dark:text-white dark:hover:text-white/80 dark:focus-visible:ring-white"
                                            >
                                                Log in
                                            </Link>
                                            <Link
                                                href={route("register")}
                                                className="ml-4 rounded-md px-3 py-2 text-black ring-1 ring-transparent transition hover:text-black/70 focus:outline-none focus-visible:ring-[#FF2D20] dark:text-white dark:hover:text-white/80 dark:focus-visible:ring-white"
                                            >
                                                Register
                                            </Link>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </nav>

                    {/* KONTEN UTAMA HALAMAN
                        Ini menggantikan <main> bawaan Laravel.
                    */}
                    <main className="w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                        <motion.div
                            className="bg-white dark:bg-zinc-900 overflow-hidden shadow-sm sm:rounded-lg p-10 text-center"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                                Selamat Datang di Sistem Reservasi Kami!
                            </h1>
                            <p className="text-gray-700 dark:text-gray-400">
                                Ini adalah halaman depan yang dibuat dengan
                                React dan Framer Motion.
                            </p>
                        </motion.div>
                    </main>

                    {/* Footer bawaan, biarkan saja */}
                    <footer className="py-16 text-center text-sm text-black dark:text-white/70">
                        Laravel v{laravelVersion} (PHP v{phpVersion})
                    </footer>
                </div>
            </div>
        </>
    );
}
