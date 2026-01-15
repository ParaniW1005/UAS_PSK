import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LayoutGrid, ShieldCheck, AtSign, LogIn } from 'lucide-react'; // Ikon baru
import toast from 'react-hot-toast';
import { useAppContext } from '../../Context/AppContext';
import TombolUtama from '../../Components/Atoms/Button'; // Aliasing nama
import InputField from '../../Components/Atoms/Input';   // Aliasing nama
import GlassCard from '../../Components/Atoms/Card';    // Aliasing nama

import { useLogin } from '../../Hooks/useAuth';

const MasukAkun = () => {
  const arahkan = useNavigate();
  const { login } = useAppContext();
  const [sedangMemuat, setSedangMemuat] = useState(false);
  
  // Menggunakan state untuk input agar logika berbeda dengan aslinya
  const [formData, setFormData] = useState({ survel: '', rahasia: '' });
  const authMutation = useLogin();

  const eksekusiLogin = async (e) => {
    e.preventDefault();
    setSedangMemuat(true);

    try {
      const respons = await authMutation.mutateAsync({ 
        email: formData.survel, 
        password: formData.rahasia 
      });

      // Pemetaan data user dengan sedikit perbedaan struktur default
      login({
        id: respons.id,
        name: respons.name,
        email: respons.email,
        phone: respons.phone || "Tidak ada nomor",
        avatar: respons.avatar
      });

      toast.success('Akses Berhasil. Selamat Datang!');
      arahkan('/admin/dashboard');
    } catch (err) {
      toast.error(err.message || 'Kredensial salah, silakan cek kembali.');
    } finally {
      setSedangMemuat(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6 font-sans">
      <div className="w-full max-w-md">
        {/* Logo & Judul Baru */}
        <div className="mb-8 flex flex-col items-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xl shadow-emerald-200">
            <LayoutGrid size={28} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Transaksiku<span className="text-emerald-600"></span>
          </h1>
          <p className="text-sm text-slate-500">UAS PEMSIK</p>
        </div>

        <GlassCard className="border-none bg-white p-10 shadow-2xl shadow-slate-200/50 rounded-3xl">
          <div className="mb-8">
            <h2 className="text-lg font-bold text-slate-800">Silakan Masuk</h2>
            <p className="text-xs text-slate-400 font-medium mt-1">Gunakan akun terdaftar Anda</p>
          </div>

          <form onSubmit={eksekusiLogin} className="space-y-5">
            <InputField
              label="Email Pengguna"
              type="email"
              placeholder="contoh@domain.com"
              required
              icon={AtSign}
              value={formData.survel}
              onChange={(e) => setFormData({...formData, survel: e.target.value})}
              className="rounded-2xl border-slate-100 bg-slate-50 transition-all focus:bg-white focus:ring-emerald-500/20"
            />

            <div className="relative">
              <InputField
                label="Kata Sandi"
                type="password"
                placeholder="Minimal 8 karakter"
                required
                icon={ShieldCheck}
                value={formData.rahasia}
                onChange={(e) => setFormData({...formData, rahasia: e.target.value})}
                className="rounded-2xl border-slate-100 bg-slate-50 transition-all focus:bg-white focus:ring-emerald-500/20"
              />
              <button type="button" className="absolute right-1 top-0 text-[11px] font-semibold text-emerald-600 hover:underline">
                Lupa?
              </button>
            </div>

            <TombolUtama
              type="submit"
              className="mt-2 w-full py-4 rounded-2xl bg-slate-900 text-white font-semibold shadow-lg hover:bg-emerald-700 hover:-translate-y-0.5 transition-all duration-200"
              isLoading={sedangMemuat}
              icon={LogIn}
            >
              Masuk Sekarang
            </TombolUtama>
          </form>

          <div className="mt-8 border-t border-slate-50 pt-6 text-center">
            <p className="text-xs font-medium text-slate-500">
              Baru di sini? 
              <Link to="/register" className="ml-1 text-emerald-600 hover:font-bold transition-all">Buat Akun</Link>
            </p>
          </div>
        </GlassCard>

        <p className="mt-8 text-center text-[10px] font-medium tracking-widest text-slate-400 uppercase">
          Design &bull; &copy; by Parani
        </p>
      </div>
    </div>
  );
};

export default MasukAkun;