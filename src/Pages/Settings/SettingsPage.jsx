import React, { useState } from 'react';
import {
    UserCircle, ShieldCheck, BellRing, Palette, SunMedium, CloudMoon,
    Monitor, LogOut, LockKeyhole, Fingerprint, BadgeCheck, Camera
} from 'lucide-react'; // Menggunakan ikon yang sedikit berbeda
import Swal from 'sweetalert2';
import { useAppContext } from '../../Context/AppContext';
import KartuPanel from '../../Components/Atoms/Card';
import TombolAksi from '../../Components/Atoms/Button';
import EntriInput from '../../Components/Atoms/Input';
import LabelStatus from '../../Components/Atoms/Badge';
import FotoProfil from '../../Components/Atoms/Avatar';
import HeaderHalaman from '../../Components/Molecules/PageHeader';
import { cn } from '../../Utils/Helpers/cn';

const HalamanPreferensi = () => {
    const { user: pengguna, settings: konfigurasi, toggleDarkMode, updateProfile, updateSettings } = useAppContext();
    const [tabAktif, setTabAktif] = useState('umum');

    // Data sesi dengan penamaan variabel baru
    const riwayatSesi = [
        { id: 101, alat: 'Desktop - Brave Browser', lokasi: 'Jakarta, ID', isCurrent: true, waktu: 'Aktif' },
        { id: 102, alat: 'Samsung Galaxy S24', lokasi: 'Surabaya, ID', isCurrent: false, waktu: '4 jam yang lalu' },
    ];

    const menuNavigasi = [
        { id: 'umum', label: 'Profil Pengguna', icon: UserCircle },
        { id: 'privasi', label: 'Keamanan Akun', icon: ShieldCheck },
        { id: 'notif', label: 'Pemberitahuan', icon: BellRing },
        { id: 'visual', label: 'Tema Aplikasi', icon: Palette },
    ];

    return (
        <div className="mx-auto max-w-6xl flex flex-col gap-8 pb-20">
            <HeaderHalaman 
                title="Konfigurasi Akun" 
                subtitle="Personalisasi profil dan sesuaikan keamanan akun Anda di satu tempat." 
            />

            <div className="grid gap-8 lg:grid-cols-12">
                {/* Sidebar Navigasi dengan Desain Baru */}
                <nav className="lg:col-span-3 flex flex-col gap-2">
                    <KartuPanel className="p-3 border-slate-100 shadow-sm">
                        {menuNavigasi.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setTabAktif(item.id)}
                                className={cn(
                                    "flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-sm font-bold transition-all",
                                    tabAktif === item.id
                                        ? "bg-slate-900 text-white shadow-xl shadow-slate-200"
                                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                                )}
                            >
                                <item.icon size={20} strokeWidth={2.5} />
                                {item.label}
                            </button>
                        ))}
                        <div className="mt-4 border-t pt-4">
                            <button className="flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-sm font-bold text-rose-500 hover:bg-rose-50 transition-colors">
                                <LogOut size={20} />
                                Keluar Aplikasi
                            </button>
                        </div>
                    </KartuPanel>
                </nav>

                {/* Area Konten Utama */}
                <main className="lg:col-span-9">
                    {tabAktif === 'umum' && (
                        <KartuPanel className="border-none shadow-md p-8 animate-in fade-in zoom-in-95 duration-300">
                            <h3 className="text-xl font-black text-slate-800 mb-8">Informasi Personal</h3>

                            <div className="mb-12 flex flex-col items-center gap-8 md:flex-row">
                                <div className="group relative">
                                    <FotoProfil src={pengguna.avatar} alt={pengguna.name} size="xl" className="ring-4 ring-slate-50 shadow-2xl" />
                                    <button
                                        onClick={() => {
                                            const randomId = Math.floor(Math.random() * 1000);
                                            const avatarBaru = `https://api.dicebear.com/7.x/avataaars/svg?seed=${randomId}`;
                                            updateProfile({ avatar: avatarBaru });
                                            Swal.fire({ title: 'Tampilan Baru!', icon: 'success', toast: true, position: 'top-end', showConfirmButton: false, timer: 2000 });
                                        }}
                                        className="absolute -bottom-2 -right-2 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-white shadow-xl hover:scale-110 transition-transform"
                                    >
                                        <Camera size={20} />
                                    </button>
                                </div>
                                <div className="text-center md:text-left">
                                    <h4 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                                        {pengguna.name} <BadgeCheck size={20} className="text-blue-500" />
                                    </h4>
                                    <p className="text-slate-400 font-medium">{pengguna.email}</p>
                                    <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
                                        <LabelStatus variant="info">ID: {pengguna.id || 'User-01'}</LabelStatus>
                                        <LabelStatus variant="success">Status: Aktif</LabelStatus>
                                    </div>
                                </div>
                            </div>

                            <form onSubmit={(e) => {
                                e.preventDefault();
                                Swal.fire('Tersimpan', 'Perubahan profil telah diterapkan.', 'success');
                            }} className="grid gap-6 md:grid-cols-2">
                                <EntriInput label="Nama Lengkap" defaultValue={pengguna.name} required />
                                <EntriInput label="Email Utama" defaultValue={pengguna.email} type="email" required />
                                <EntriInput label="No. Handphone" defaultValue={pengguna.phone} />
                                <div>
                                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Bahasa Sistem</label>
                                    <select className="w-full rounded-2xl border border-slate-100 bg-slate-50 p-3 text-sm font-bold focus:ring-2 focus:ring-slate-200 outline-none">
                                        <option value="id">Indonesia (ID)</option>
                                        <option value="en">English (US)</option>
                                    </select>
                                </div>
                                <div className="md:col-span-2 flex justify-end gap-4 mt-8 border-t pt-8">
                                    <TombolAksi variant="secondary" className="rounded-xl px-8 py-3">Batalkan</TombolAksi>
                                    <TombolAksi type="submit" className="rounded-xl px-8 py-3 bg-slate-900">Update Profil</TombolAksi>
                                </div>
                            </form>
                        </KartuPanel>
                    )}

                    {tabAktif === 'privasi' && (
                        <div className="space-y-6 animate-in slide-in-from-bottom-5 duration-500">
                            <KartuPanel className="p-8">
                                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                    <LockKeyhole size={20} /> Ubah Kata Sandi
                                </h3>
                                <div className="grid gap-4 max-w-md">
                                    <EntriInput label="Sandi Saat Ini" type="password" />
                                    <EntriInput label="Sandi Baru" type="password" />
                                    <TombolAksi className="w-fit mt-2 bg-slate-900 px-6">Ganti Password</TombolAksi>
                                </div>
                            </KartuPanel>

                            <KartuPanel className="p-8">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                            <Fingerprint size={20} /> Otentikasi Dua Faktor
                                        </h3>
                                        <p className="text-sm text-slate-400 mt-1">Gunakan kode unik untuk keamanan maksimal.</p>
                                    </div>
                                    <button 
                                        onClick={() => updateSettings({ twoFactor: !konfigurasi.twoFactor })}
                                        className={cn(
                                            "w-14 h-8 rounded-full p-1 transition-colors",
                                            konfigurasi.twoFactor ? "bg-emerald-500" : "bg-slate-200"
                                        )}
                                    >
                                        <div className={cn("bg-white w-6 h-6 rounded-full shadow-md transition-transform", konfigurasi.twoFactor ? "translate-x-6" : "translate-x-0")} />
                                    </button>
                                </div>
                            </KartuPanel>
                        </div>
                    )}

                    {tabAktif === 'visual' && (
                        <KartuPanel className="p-8 animate-in fade-in duration-300">
                            <h3 className="text-lg font-bold text-slate-900 mb-8">Preferensi Tampilan</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div 
                                    onClick={() => konfigurasi.darkMode && toggleDarkMode()} 
                                    className={cn(
                                        "group cursor-pointer rounded-3xl border-4 p-6 text-center transition-all",
                                        !konfigurasi.darkMode ? "border-slate-900 bg-slate-50" : "border-transparent bg-slate-100"
                                    )}
                                >
                                    <div className="mb-4 flex h-32 w-full items-center justify-center rounded-2xl bg-white shadow-inner group-hover:scale-105 transition-transform">
                                        <SunMedium size={48} className="text-orange-400" />
                                    </div>
                                    <span className="font-black text-slate-800">Light / Terang</span>
                                </div>
                                <div 
                                    onClick={() => !konfigurasi.darkMode && toggleDarkMode()} 
                                    className={cn(
                                        "group cursor-pointer rounded-3xl border-4 p-6 text-center transition-all",
                                        konfigurasi.darkMode ? "border-violet-500 bg-slate-900" : "border-transparent bg-slate-100"
                                    )}
                                >
                                    <div className="mb-4 flex h-32 w-full items-center justify-center rounded-2xl bg-slate-800 shadow-inner group-hover:scale-105 transition-transform">
                                        <CloudMoon size={48} className="text-violet-400" />
                                    </div>
                                    <span className={cn("font-black", konfigurasi.darkMode ? "text-white" : "text-slate-800")}>Dark / Gelap</span>
                                </div>
                            </div>
                        </KartuPanel>
                    )}
                </main>
            </div>
        </div>
    );
};

export default HalamanPreferensi;