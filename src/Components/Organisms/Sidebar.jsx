import React from 'react';
import {
    LayoutGrid,
    Navigation,
    Wallet,
    BarChart3,
    Bolt,
    Power,
    ArrowLeftFromLine,
    ArrowRightFromLine
} from 'lucide-react'; // Menggunakan ikon yang setipe tapi berbeda nama
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { cn } from '../../Utils/Helpers/cn';
import { useAppContext } from '../../Context/AppContext';
import FotoProfil from '../Atoms/Avatar'; // Alias nama import
import NavItem from '../Molecules/NavMenuItem'; // Alias nama import
import LoadingSpinner from '../Atoms/Spinner'; // Alias nama import

const navigasiUtama = [
    { label: 'Ringkasan', path: '/admin/dashboard', icon: LayoutGrid },
    { label: 'Kirim Dana', path: '/admin/transfer', icon: Navigation },
    { label: 'Buku Alamat', path: '/admin/rekening', icon: Wallet },
    { label: 'Statistik', path: '/admin/laporan', icon: BarChart3 },
    { label: 'Pengaturan', path: '/admin/settings', icon: Bolt },
];

const SidebarNav = ({ isOpen, toggleSidebar }) => {
    const { user: akun, logout: keluar, isLoading: sedangMemuat } = useAppContext();
    const navigate = useNavigate();

    const eksekusiLogout = () => {
        Swal.fire({
            title: 'Selesaikan Sesi?',
            text: "Anda akan keluar dari panel kendali keamanan.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#8b5cf6', // Menggunakan warna violet
            cancelButtonColor: '#64748b', // Slate
            confirmButtonText: 'Ya, Keluar',
            cancelButtonText: 'Kembali'
        }).then((res) => {
            if (res.isConfirmed) {
                keluar();
                navigate('/');
            }
        });
    };

    if (sedangMemuat || !akun) {
        return (
            <aside className={cn(
                "fixed left-0 top-0 z-40 h-screen transition-all duration-500 border-r border-slate-100 bg-white dark:bg-slate-900 dark:border-slate-800",
                isOpen ? "w-64" : "w-20"
            )}>
                <div className="flex h-full items-center justify-center">
                    <LoadingSpinner size="sm" />
                </div>
            </aside>
        );
    }

    return (
        <aside className={cn(
            "fixed left-0 top-0 z-40 h-screen transition-all duration-300 border-r border-slate-200/60 bg-slate-50/50 backdrop-blur-md dark:bg-slate-950 dark:border-slate-800",
            isOpen ? "w-64" : "w-20"
        )}>
            <div className="flex h-full flex-col p-4">
                {/* Logo Area */}
                <div className="mb-12 flex items-center justify-center h-12">
                    <div className={cn(
                        "flex items-center gap-3 transition-all duration-300",
                        isOpen ? "scale-100" : "scale-110"
                    )}>
                        <div className="bg-violet-600 text-white p-2 rounded-2xl shadow-lg shadow-violet-200 dark:shadow-none">
                            <Navigation size={22} />
                        </div>
                        {isOpen && (
                            <span className="font-black text-xl tracking-tight text-slate-800 dark:text-white">
                                Transaksiku<span className="text-violet-600"></span>
                            </span>
                        )}
                    </div>
                </div>

                {/* Main Menu */}
                <nav className="flex-1 space-y-2">
                    {navigasiUtama.map((item) => (
                        <NavItem
                            key={item.label}
                            to={item.path}
                            icon={item.icon}
                            label={item.label}
                            isOpen={isOpen}
                            // Custom class untuk membedakan gaya saat aktif bisa dikelola di NavItem
                        />
                    ))}
                </nav>

                {/* Bottom Section */}
                <div className="mt-auto space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
                    {/* User Mini Card */}
                    <div className={cn(
                        "flex items-center gap-3 rounded-2xl p-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm",
                        !isOpen && "justify-center"
                    )}>
                        <FotoProfil
                            src={akun.avatar}
                            alt={akun.name}
                            size="md"
                            className="ring-2 ring-violet-100 dark:ring-violet-900/30"
                        />
                        {isOpen && (
                            <div className="flex-1 overflow-hidden">
                                <p className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">{akun.name}</p>
                                <p className="text-[10px] font-medium text-slate-400 truncate uppercase tracking-tighter">{akun.email}</p>
                            </div>
                        )}
                    </div>

                    {/* Logout Action */}
                    <button
                        onClick={eksekusiLogout}
                        className={cn(
                            "group flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-900/10 transition-all",
                            !isOpen && "justify-center"
                        )}
                    >
                        <Power size={20} className="group-hover:rotate-12 transition-transform" />
                        {isOpen && <span>Akhiri Sesi</span>}
                    </button>

                    {/* Floating Toggle Button */}
                    <button
                        onClick={toggleSidebar}
                        className="absolute -right-3 top-20 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white shadow-md dark:border-slate-800 dark:bg-slate-900 text-slate-400 hover:text-violet-600 transition-all hover:scale-110"
                    >
                        {isOpen ? <ArrowLeftFromLine size={14} /> : <ArrowRightFromLine size={14} />}
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default SidebarNav;