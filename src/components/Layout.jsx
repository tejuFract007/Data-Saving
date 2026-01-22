import { Link, useLocation } from 'react-router-dom';
import { PlusCircle, Database } from 'lucide-react';
import { clsx } from 'clsx';

export function Layout({ children }) {
    const location = useLocation();

    const navItems = [
        { label: 'New Record', path: '/', icon: PlusCircle },
        { label: 'All Records', path: '/records', icon: Database },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md">
                            DS
                        </div>
                        <span className="font-semibold text-xl tracking-tight text-slate-800">DataSaver</span>
                    </div>

                    <nav className="flex gap-1">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={clsx(
                                        "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2",
                                        isActive
                                            ? "bg-brand-50 text-brand-700 shadow-sm ring-1 ring-brand-200"
                                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                    )}
                                >
                                    <Icon size={18} />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </header>

            <main className="flex-1 max-w-5xl mx-auto w-full p-6">
                {children}
            </main>

            <footer className="border-t border-slate-200 bg-white py-6 mt-auto">
                <div className="max-w-5xl mx-auto px-6 text-center text-slate-400 text-sm">
                    &copy; {new Date().getFullYear()} DataSaver Pro. Built for efficiency.
                </div>
            </footer>
        </div>
    );
}
