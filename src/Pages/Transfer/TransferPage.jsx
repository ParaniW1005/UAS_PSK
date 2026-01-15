import React, { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Swal from 'sweetalert2';
import {
    Zap, PartyPopper, Landmark, FileDown, RotateCcw, ShieldAlert
} from 'lucide-react';

// Refactor import dengan penamaan alias (aliasing)
import { useSavedAccounts as useBukuKontak } from '../../Hooks/useAccounts';
import { 
    useTransferTemplates as useDaftarTemplate, 
    useTransfer as useEksekusiTransfer, 
    useAddTransferTemplate as useBuatTemplate 
} from '../../Hooks/useTransfer';
import { useDashboardStats as useDataDashboard } from '../../Hooks/useDashboard';
import { useAppContext } from '../../Context/AppContext';
import WadahKonten from '../../Components/Atoms/Card';
import TombolUtama from '../../Components/Atoms/Button';
import EntriInput from '../../Components/Atoms/Input';
import JudulHalaman from '../../Components/Molecules/PageHeader';
import KartuModel from '../../Components/Molecules/TemplateCard';
import KartuSaldo from '../../Components/Molecules/BalanceCard';
import { cn } from '../../Utils/Helpers/cn';

// Skema validasi dengan pesan kustom bahasa Indonesia yang berbeda
const skemaTransfer = z.object({
    recipientAccount: z.string().min(5, 'Nomor rekening harus diisi dengan benar'),
    recipientName: z.string().min(3, 'Nama penerima tidak boleh kosong'),
    bankName: z.string().min(2, 'Nama bank tujuan diperlukan'),
    amount: z.string().transform(v => Number(v)).refine(n => n >= 10000, 'Minimum transaksi adalah Rp 10.000'),
    notes: z.string().optional(),
    scheduled: z.boolean().optional(),
    saveAsTemplate: z.boolean().optional(),
    templateName: z.string().optional(),
}).refine(data => !data.saveAsTemplate || (data.saveAsTemplate && data.templateName && data.templateName.length > 2), {
    message: "Nama pintasan minimal 3 huruf",
    path: ["templateName"],
});

const HalamanKirimUang = () => {
    const { user: pengguna } = useAppContext();
    const { data: kontakFavorit } = useBukuKontak();
    const { data: daftarTemplate } = useDaftarTemplate();
    const { mutateAsync: kirimDana } = useEksekusiTransfer();
    const { mutateAsync: simpanPintasan } = useBuatTemplate();

    const { data: infoSaldo } = useDataDashboard();
    const saldoSekarang = infoSaldo?.totalBalance ?? pengguna.balance;

    const [tahapan, setTahapan] = useState(1); // Mengganti 'step' menjadi 'tahapan'
    const [dataTransaksi, setDataTransaksi] = useState(null);

    const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm({
        resolver: zodResolver(skemaTransfer),
        defaultValues: { scheduled: false }
    });

    const prosesValidasiAwal = (data) => {
        if (data.amount > saldoSekarang) {
            return Swal.fire('Saldo Menipis', 'Maaf, saldo Anda tidak mencukupi.', 'warning');
        }
        setDataTransaksi(data);
        setTahapan(2);
    };

    const selesaikanTransaksi = async () => {
        try {
            Swal.fire({
                title: 'Sedang Mengirim...',
                didOpen: () => Swal.showLoading(),
                allowOutsideClick: false
            });

            await kirimDana(dataTransaksi);

            if (dataTransaksi.saveAsTemplate) {
                await simpanPintasan({
                    name: dataTransaksi.templateName,
                    recipientName: dataTransaksi.recipientName,
                    recipientAccount: dataTransaksi.recipientAccount,
                    bankName: dataTransaksi.bankName,
                    amount: dataTransaksi.amount
                });
            }

            Swal.close();
            setTahapan(3);
        } catch (err) {
            Swal.fire('Gagal', 'Terjadi gangguan koneksi, silakan coba lagi.', 'error');
        }
    };

    const formatRupiah = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

    return (
        <div className="mx-auto max-w-5xl flex flex-col gap-8 pb-16">
            <JudulHalaman title="Layanan Transfer" subtitle="Pindahkan dana ke rekening manapun dengan sistem keamanan terenkripsi." />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Kolom Kiri: Form/Konfirmasi/Sukses */}
                <div className="lg:col-span-8">
                    {tahapan === 1 && (
                        <WadahKonten className="border-none shadow-xl rounded-3xl p-8">
                            <form onSubmit={handleSubmit(prosesValidasiAwal)} className="space-y-8">
                                <div className="space-y-4">
                                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">Informasi Tujuan</h3>
                                    
                                    <select
                                        onChange={(e) => {
                                            const item = kontakFavorit.find(a => a.accountNumber === e.target.value);
                                            if (item) {
                                                setValue('recipientName', item.name);
                                                setValue('recipientAccount', item.accountNumber);
                                                setValue('bankName', item.bankName);
                                            }
                                        }}
                                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-3 text-sm focus:border-blue-500 transition-all outline-none"
                                    >
                                        <option value="">-- Gunakan Kontak Favorit --</option>
                                        {kontakFavorit?.map(acc => (
                                            <option key={acc.id} value={acc.accountNumber}>{acc.name} ({acc.bankName})</option>
                                        ))}
                                    </select>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <EntriInput label="No. Rekening" placeholder="Misal: 00987xxx" {...register('recipientAccount')} error={errors.recipientAccount?.message} />
                                        <EntriInput label="Nama Bank" placeholder="Misal: Bank Mandiri" {...register('bankName')} error={errors.bankName?.message} />
                                    </div>
                                    <EntriInput label="Pemilik Rekening" placeholder="Nama Lengkap" {...register('recipientName')} error={errors.recipientName?.message} />
                                </div>

                                <div className="space-y-4 border-t pt-8">
                                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">Jumlah Dana</h3>
                                    <EntriInput label="Nominal (IDR)" type="number" {...register('amount')} error={errors.amount?.message} icon={Landmark} />
                                    <EntriInput label="Berita Acara" placeholder="Contoh: Pembayaran Invoice #01" {...register('notes')} />
                                </div>

                                <div className="space-y-4">
                                    <div className={cn("p-5 rounded-2xl transition-all border-2", watch('saveAsTemplate') ? "border-emerald-200 bg-emerald-50/50" : "border-slate-50 bg-slate-50/50")}>
                                        <div className="flex items-center gap-3">
                                            <input type="checkbox" id="checkTemplate" {...register('saveAsTemplate')} className="w-5 h-5 rounded-md accent-emerald-600" />
                                            <label htmlFor="checkTemplate" className="text-sm font-bold text-slate-700">Jadikan transaksi ini sebagai favorit</label>
                                        </div>
                                        {watch('saveAsTemplate') && (
                                            <div className="mt-4 animate-in slide-in-from-top-2">
                                                <EntriInput placeholder="Nama Pintasan (Misal: Uang Sewa)" {...register('templateName')} error={errors.templateName?.message} className="bg-white border-emerald-100" />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <TombolUtama type="submit" className="w-full py-4 bg-slate-900 rounded-2xl font-bold shadow-2xl hover:bg-blue-700 transition-all" icon={Zap}>
                                    Tinjau Transaksi
                                </TombolUtama>
                            </form>
                        </WadahKonten>
                    )}

                    {tahapan === 2 && dataTransaksi && (
                        <WadahKonten className="p-8 border-none shadow-2xl rounded-3xl animate-in zoom-in-95 duration-300">
                            <div className="text-center mb-8">
                                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Estimasi Pengiriman</p>
                                <h2 className="text-4xl font-black text-slate-900 mt-2">{formatRupiah(dataTransaksi.amount)}</h2>
                            </div>

                            <div className="bg-slate-50 rounded-2xl p-6 space-y-4 mb-8">
                                <div className="flex justify-between border-b border-slate-200 pb-3">
                                    <span className="text-slate-500 text-sm font-medium">Penerima</span>
                                    <span className="font-bold text-slate-900">{dataTransaksi.recipientName}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-200 pb-3">
                                    <span className="text-slate-500 text-sm font-medium">Bank / Rekening</span>
                                    <span className="font-bold text-slate-900">{dataTransaksi.bankName} - {dataTransaksi.recipientAccount}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500 text-sm font-medium">Biaya Layanan</span>
                                    <span className="font-bold text-blue-600">BEBAS BIAYA</span>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <TombolUtama variant="secondary" className="flex-1 rounded-2xl" onClick={() => setTahapan(1)}>Kembali</TombolUtama>
                                <TombolUtama className="flex-1 rounded-2xl bg-blue-600" onClick={selesaikanTransaksi}>Konfirmasi & Kirim</TombolUtama>
                            </div>
                        </WadahKonten>
                    )}

                    {tahapan === 3 && dataTransaksi && (
                        <WadahKonten className="text-center p-12 rounded-3xl shadow-2xl border-none animate-in fade-in duration-700">
                            <div className="mx-auto w-24 h-24 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
                                <PartyPopper size={48} />
                            </div>
                            <h2 className="text-3xl font-black text-slate-900">Dana Terkirim!</h2>
                            <p className="text-slate-500 mt-2">Bukti transaksi telah dikirim ke email Anda secara otomatis.</p>

                            <div className="my-10 p-8 border-4 border-double border-slate-100 rounded-3xl">
                                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest block mb-2">Struk Digital</span>
                                <h4 className="text-3xl font-black text-slate-900">{formatRupiah(dataTransaksi.amount)}</h4>
                            </div>

                            <div className="flex flex-col gap-4">
                                <TombolUtama icon={FileDown} className="w-full bg-slate-900 py-4 rounded-2xl">Simpan Bukti (JPG)</TombolUtama>
                                <button onClick={() => { setTahapan(1); reset(); }} className="flex items-center justify-center gap-2 text-slate-400 font-bold hover:text-blue-600 transition-colors">
                                    <RotateCcw size={18} /> Kembali ke Menu Utama
                                </button>
                            </div>
                        </WadahKonten>
                    )}
                </div>

                {/* Kolom Kanan: Saldo & Info */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <KartuSaldo balance={saldoSekarang} formatCurrency={formatRupiah} />
                    
                    <WadahKonten className="p-6 bg-slate-900 text-white border-none rounded-3xl shadow-xl">
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6">Template Pintar</h3>
                        <div className="space-y-4">
                            {daftarTemplate?.map(tpl => (
                                <KartuModel
                                    key={tpl.id}
                                    name={tpl.name}
                                    amount={tpl.amount}
                                    formatCurrency={formatRupiah}
                                    onClick={() => {
                                        setValue('recipientName', tpl.recipientName);
                                        setValue('recipientAccount', tpl.recipientAccount);
                                        setValue('bankName', tpl.bankName);
                                        setValue('amount', tpl.amount.toString());
                                    }}
                                />
                            ))}
                        </div>
                    </WadahKonten>

                    <WadahKonten className="bg-amber-50 border-none p-6 rounded-3xl">
                        <div className="flex gap-4">
                            <div className="bg-white p-2 h-fit rounded-xl shadow-sm text-amber-500">
                                <ShieldAlert size={24} />
                            </div>
                            <div>
                                <h5 className="font-bold text-amber-900 text-sm">Proteksi Keamanan</h5>
                                <p className="text-amber-700 text-[11px] leading-relaxed mt-1">
                                    Sistem kami mendeteksi aktivitas mencurigakan secara otomatis. Pastikan Anda tidak membagikan kode rahasia kepada siapapun.
                                </p>
                            </div>
                        </div>
                    </WadahKonten>
                </div>
            </div>
        </div>
    );
};

export default HalamanKirimUang;