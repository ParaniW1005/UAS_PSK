import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LayoutGrid, UserCircle, Mail, ShieldAlert, UserPlus } from 'lucide-react'; // Ikon baru
import toast from 'react-hot-toast';
import TombolUtama from '../../Components/Atoms/Button'; // Aliasing nama
import InputField from '../../Components/Atoms/Input';   // Aliasing nama
import GlassCard from '../../Components/Atoms/Card';    // Aliasing nama

import { useRegister } from '../../Hooks/useAuth';

const BuatAkunBaru = () => {
    const arahkan = useNavigate();
    const [sedangMemuat, setSedangMemuat] = useState(false);
    const registerMutation = useRegister();

    // Menggunakan state terpusat untuk form data agar logika berbeda
    const [entriForm, setEntriForm] = useState({
        namaLengkap: '',
        emailUser: '',
        sandi: '',
        konfirmasiSandi: ''
    });

    const eksekusiDaftar = async (e) => {
        e.preventDefault();
        setSedangMemuat(true);

        // Validasi kecocokan sandi
        if (entriForm.sandi !== entriForm.konfirmasiSandi) {
            toast.error('Verifikasi kata sandi tidak sesuai!');
            setSedangMemuat(false);
            return;
        }

        try {
            await registerMutation.mutateAsync({ 
                name: entriForm.namaLengkap, 
                email: entriForm.emailUser, 
                password: entriForm.sandi 
            });
            
            toast.success('Akun Berhasil Dibuat! Silakan masuk.');
            arahkan('/');
        } catch (err) {
            toast.error(err.message || 'Pendaftaran gagal! Silakan gunakan email lain.');
        } finally {
            setSedangMemuat(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
            <div className="w-full max-w-md">
                {/* Branding Baru */}
                <div className="mb-8 flex flex-col items-center">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xl shadow-emerald-200">
                        <LayoutGrid size={28} />
                    </div>
                    <h1 className="text-xl font-bold tracking-tight text-slate-900">
                        Trnsaksiku<span className="text-emerald-600"></span>
                    </h1>
                </div>

                <GlassCard className="border-none bg-white p-8 shadow-2xl shadow-slate-200/50 rounded-3xl">
                    <div className="mb-8 text-center">
                        <h2 className="text-lg font-bold text-slate-800 uppercase tracking-widest">Registrasi Akun</h2>
                        <div className="h-1 w-8 bg-emerald-500 mx-auto mt-2 rounded-full"></div>
                    </div>

                    <form onSubmit={eksekusiDaftar} className="space-y-4">
                        <InputField
                            label="Nama Pengguna"
                            placeholder="Masukkan nama lengkap"
                            required
                            icon={UserCircle}
                            value={entriForm.namaLengkap}
                            onChange={(e) => setEntriForm({...entriForm, namaLengkap: e.target.value})}
                            className="rounded-2xl border-slate-100 bg-slate-50 transition-all focus:bg-white focus:ring-emerald-500/20"
                        />
                        <InputField
                            label="Alamat Surel"
                            type="email"
                            placeholder="email@domain.com"
                            required
                            icon={Mail}
                            value={entriForm.emailUser}
                            onChange={(e) => setEntriForm({...entriForm, emailUser: e.target.value})}
                            className="rounded-2xl border-slate-100 bg-slate-50 transition-all focus:bg-white focus:ring-emerald-500/20"
                        />
                        <InputField
                            label="Kata Sandi"
                            type="password"
                            placeholder="Min. 8 Karakter"
                            required
                            icon={ShieldAlert}
                            value={entriForm.sandi}
                            onChange={(e) => setEntriForm({...entriForm, sandi: e.target.value})}
                            className="rounded-2xl border-slate-100 bg-slate-50 transition-all focus:bg-white focus:ring-emerald-500/20"
                        />
                        <InputField
                            label="Ulangi Sandi"
                            type="password"
                            placeholder="••••••••"
                            required
                            icon={ShieldAlert}
                            value={entriForm.konfirmasiSandi}
                            onChange={(e) => setEntriForm({...entriForm, konfirmasiSandi: e.target.value})}
                            className="rounded-2xl border-slate-100 bg-slate-50 transition-all focus:bg-white focus:ring-emerald-500/20"
                        />

                        <TombolUtama
                            type="submit"
                            className="w-full py-4 mt-4 rounded-2xl bg-slate-900 text-white font-bold shadow-lg hover:bg-emerald-700 transition-all duration-200"
                            isLoading={sedangMemuat}
                            icon={UserPlus}
                        >
                            Daftar Sekarang
                        </TombolUtama>
                    </form>

                    <p className="mt-8 text-center text-xs font-medium text-slate-500">
                        Sudah punya akun? 
                        <Link to="/" className="ml-1 text-emerald-600 font-bold hover:underline transition-all">Masuk di sini</Link>
                    </p>
                </GlassCard>

                <div className="mt-10 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                        &copy; 2026 ArusKas Digital &bull; V.1.0
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BuatAkunBaru;