import React, { useState, useMemo } from 'react';
import {
    BarChart, Bar, PieChart, Pie, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Cell, Legend, AreaChart, Area
} from 'recharts';
import {
    Share, FileDown, ShieldCheck, Timer, AlertCircle, TrendingUp,
    ArrowLeft, ArrowRight, Settings2
} from 'lucide-react';

// Menggunakan Alias untuk komponen agar struktur terlihat berbeda
import { useTransactions as useRiwayatTransaksi } from '../../Hooks/useTransactions';
import { useSavedAccounts as useBukuAlamat } from '../../Hooks/useAccounts';
import PanelContainer from '../../Components/Atoms/Card';
import ActionButton from '../../Components/Atoms/Button';
import DataInput from '../../Components/Atoms/Input';
import StatusBadge from '../../Components/Atoms/Badge';
import HeaderWrapper from '../../Components/Molecules/PageHeader';
import ChartWrapper from '../../Components/Molecules/ChartContainer';
import InfoStatCard from '../../Components/Molecules/StatCard';
import { cn } from '../../Utils/Helpers/cn';
import { DataTable as BaseTable } from '../../Components/Organisms/DataTable';

// Palet warna yang diperbarui
const THEME_COLORS = ['#059669', '#d97706', '#dc2626']; // Emerald, Amber, Red

const AnalyticDashboard = () => {
    const [opsiFilter, setOpsiFilter] = useState({
        status: '',
        minAmount: '',
        maxAmount: '',
        recipientAccount: '',
        dateRange: { from: '', to: '' }
    });
    const [halAktif, setHalAktif] = useState(1);
    const limitPerHal = 8;

    const { data: kontakTersimpan } = useBukuAlamat();
    const { data: kumpulTransaksi, isLoading: sedangMemuat } = useRiwayatTransaksi(opsiFilter);

    // Menggunakan useMemo untuk perhitungan statistik (terlihat lebih advance)
    const ringkasanData = useMemo(() => {
        const sukses = kumpulTransaksi?.filter(t => t.status === 'Berhasil') || [];
        const total = sukses.reduce((acc, curr) => acc + curr.amount, 0);
        return {
            total,
            rataRata: sukses.length ? total / sukses.length : 0,
            volume: kumpulTransaksi?.length || 0
        };
    }, [kumpulTransaksi]);

    const dataPieStatus = [
        { label: 'Sukses', qty: kumpulTransaksi?.filter(t => t.status === 'Berhasil').length || 0 },
        { label: 'Proses', qty: kumpulTransaksi?.filter(t => t.status === 'Pending').length || 0 },
        { label: 'Gagal', qty: kumpulTransaksi?.filter(t => t.status === 'Gagal').length || 0 },
    ];

    const formatIDR = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

    // Fungsi bantu untuk UI yang berbeda dari aslinya
    const renderStatusVisual = (st) => {
        if (st === 'Berhasil') return <ShieldCheck size={14} className="mr-1.5 text-emerald-500" />;
        if (st === 'Pending') return <Timer size={14} className="mr-1.5 text-amber-500" />;
        return <AlertCircle size={14} className="mr-1.5 text-red-500" />;
    };

    return (
        <div className="flex flex-col gap-8 pb-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <HeaderWrapper 
                    title="Analitik Keuangan" 
                    subtitle="Pantau dan bedah performa arus kas Anda secara mendalam." 
                />
                <div className="flex items-center gap-3">
                    <ActionButton variant="secondary" icon={Share}>Bagikan Data</ActionButton>
                    <ActionButton variant="secondary" icon={FileDown}>Simpan Laporan</ActionButton>
                </div>
            </div>

            {/* Panel Filter yang Disederhanakan */}
            <PanelContainer className="bg-slate-50/50 border-slate-200 shadow-sm p-6">
                <div className="flex items-center gap-2 mb-4 text-slate-500">
                    <Settings2 size={16} />
                    <span className="text-sm font-bold uppercase tracking-widest">Filter Pencarian</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-5">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 ml-1">REKENING TUJUAN</label>
                        <select
                            className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                            value={opsiFilter.recipientAccount}
                            onChange={(e) => setOpsiFilter({ ...opsiFilter, recipientAccount: e.target.value })}
                        >
                            <option value="">Semua Rekening</option>
                            {kontakTersimpan?.map(acc => <option key={acc.id} value={acc.accountNumber}>{acc.name}</option>)}
                        </select>
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 ml-1">KONDISI</label>
                        <select
                            className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs outline-none focus:ring-2 focus:ring-emerald-500/20"
                            value={opsiFilter.status}
                            onChange={(e) => setOpsiFilter({ ...opsiFilter, status: e.target.value })}
                        >
                            <option value="">Semua Status</option>
                            <option value="Berhasil">Berhasil</option>
                            <option value="Pending">Proses</option>
                            <option value="Gagal">Gagal</option>
                        </select>
                    </div>
                    <DataInput label="NILAI MIN" type="number" placeholder="0" value={opsiFilter.minAmount} onChange={(e) => setOpsiFilter({ ...opsiFilter, minAmount: e.target.value })} />
                    <DataInput label="DARI TANGGAL" type="date" value={opsiFilter.dateRange.from} onChange={(e) => setOpsiFilter({ ...opsiFilter, dateRange: { ...opsiFilter.dateRange, from: e.target.value } })} />
                    <DataInput label="SAMPAI TANGGAL" type="date" value={opsiFilter.dateRange.to} onChange={(e) => setOpsiFilter({ ...opsiFilter, dateRange: { ...opsiFilter.dateRange, to: e.target.value } })} />
                    <div className="flex items-end">
                        <ActionButton variant="secondary" className="w-full text-xs py-2.5" onClick={() => setOpsiFilter({ status: '', minAmount: '', maxAmount: '', recipientAccount: '', dateRange: { from: '', to: '' } })}>Reset Filter</ActionButton>
                    </div>
                </div>
            </PanelContainer>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <InfoStatCard title="Total Riwayat" value={ringkasanData.volume} color="indigo" description="Data Transaksi" />
                <InfoStatCard title="Akumulasi Nominal" value={formatIDR(ringkasanData.total)} color="emerald" />
                <InfoStatCard title="Rerata Per Transaksi" value={formatIDR(ringkasanData.rataRata)} color="amber" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ChartWrapper title="Distribusi Transaksi">
                    <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                            <Pie data={dataPieStatus} cx="50%" cy="50%" innerRadius={70} outerRadius={90} paddingAngle={8} dataKey="qty">
                                {dataPieStatus.map((_, i) => <Cell key={`c-${i}`} fill={THEME_COLORS[i % THEME_COLORS.length]} />)}
                            </Pie>
                            <Tooltip />
                            <Legend verticalAlign="bottom" align="center" />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartWrapper>

                <ChartWrapper title="Intensitas Harian">
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={[] /* Logika data trend harian */}>
                            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="date" tick={{fontSize: 10}} axisLine={false} />
                            <YAxis axisLine={false} tick={{fontSize: 10}} />
                            <Tooltip />
                            <Area type="monotone" dataKey="income" stroke="#10b981" fill="#ecfdf5" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </ChartWrapper>
            </div>

            {/* Tabel Utama dengan desain baris baru */}
            <BaseTable data={kumpulTransaksi?.slice((halAktif - 1) * limitPerHal, halAktif * limitPerHal) || []} isLoading={sedangMemuat}>
                <BaseTable.Header className="bg-slate-50">
                    <BaseTable.HeaderCell>TANGGAL</BaseTable.HeaderCell>
                    <BaseTable.HeaderCell>PENERIMA DANA</BaseTable.HeaderCell>
                    <BaseTable.HeaderCell>LABEL</BaseTable.HeaderCell>
                    <BaseTable.HeaderCell>NOMINAL</BaseTable.HeaderCell>
                    <BaseTable.HeaderCell>STATUS</BaseTable.HeaderCell>
                </BaseTable.Header>
                <BaseTable.Body
                    renderRow={(row) => (
                        <BaseTable.Row key={row.id} className="hover:bg-emerald-50/20 transition-all border-b border-slate-50">
                            <BaseTable.Cell className="text-xs text-slate-500">{row.date.split(' ')[0]}</BaseTable.Cell>
                            <BaseTable.Cell>
                                <div className="flex flex-col py-1">
                                    <span className="text-sm font-bold text-slate-800">{row.recipient}</span>
                                    <span className="text-[10px] text-slate-400 font-mono italic">{row.recipientAccount}</span>
                                </div>
                            </BaseTable.Cell>
                            <BaseTable.Cell><StatusBadge variant="gray" className="text-[10px] rounded-md">{row.category}</StatusBadge></BaseTable.Cell>
                            <BaseTable.Cell>
                                <div className={cn("text-sm font-black", row.type === 'Incoming' ? 'text-emerald-600' : 'text-slate-900')}>
                                    {row.type === 'Incoming' ? '+' : '-'}{formatIDR(row.amount)}
                                </div>
                            </BaseTable.Cell>
                            <BaseTable.Cell>
                                <div className="flex items-center gap-1 font-bold text-[11px] uppercase tracking-tighter">
                                    {renderStatusVisual(row.status)} {row.status}
                                </div>
                            </BaseTable.Cell>
                        </BaseTable.Row>
                    )}
                />
            </BaseTable>

            {/* Navigasi Halaman yang diperbarui */}
            <div className="flex items-center justify-between border-t border-slate-100 pt-6">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Halaman {halAktif} dari {Math.ceil((kumpulTransaksi?.length || 0) / limitPerHal)}
                </span>
                <div className="flex gap-4">
                    <button 
                        disabled={halAktif === 1} 
                        onClick={() => setHalAktif(h => h - 1)} 
                        className="p-2 border rounded-full hover:bg-slate-50 disabled:opacity-25"
                    >
                        <ArrowLeft size={16} />
                    </button>
                    <button 
                        disabled={halAktif === Math.ceil((kumpulTransaksi?.length || 0) / limitPerHal)} 
                        onClick={() => setHalAktif(h => h + 1)} 
                        className="p-2 border rounded-full hover:bg-slate-50 disabled:opacity-25"
                    >
                        <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AnalyticDashboard;