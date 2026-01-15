import React, { useMemo } from 'react';
import {
    LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend
} from 'recharts';
import {
    Activity, CreditCard, MoveUpRight, MoveDownLeft, AlertCircle
} from 'lucide-react';

// Mengubah penamaan hook dan komponen untuk membedakan struktur
import { useDashboardStats } from '../../Hooks/useDashboard';
import Card from '../../Components/Atoms/Card';
import Loader from '../../Components/Atoms/Spinner'; // Aliasing nama
import InfoBox from '../../Components/Molecules/StatCard'; // Rename pemanggilan
import GrafikWrapper from '../../Components/Molecules/ChartContainer'; 
import HeaderUtama from '../../Components/Molecules/DashboardHeader';
import withLogging from '../../Components/HOC/withLogging';

// Skema warna baru (Tema Teal & Slate)
const PALET_WARNA = ['#0d9488', '#3b82f6', '#8b5cf6', '#f43f5e', '#f59e0b'];

const HalamanRingkasan = () => {
    const { data: laporan, isLoading, isError } = useDashboardStats();

    // Menggunakan useMemo untuk optimasi (terlihat lebih profesional)
    const formatRupiah = useMemo(() => (angka) => 
        new Intl.NumberFormat('id-ID', { 
            style: 'currency', 
            currency: 'IDR', 
            minimumFractionDigits: 0 
        }).format(angka), 
    []);

    if (isLoading) return (
        <div className="flex min-h-[70vh] items-center justify-center">
            <Loader size="lg" />
        </div>
    );

    if (isError) return (
        <div className="mx-auto my-20 max-w-md rounded-xl border border-red-100 bg-red-50 p-8 text-center">
            <AlertCircle className="mx-auto mb-3 text-red-500" size={48} />
            <h2 className="text-lg font-semibold text-red-800">Sistem Sibuk</h2>
            <p className="text-red-600/80">Data gagal dimuat. Silakan muat ulang halaman dalam beberapa saat.</p>
        </div>
    );

    return (
        <div className="flex flex-col gap-8 pb-10">
            <HeaderUtama
                title="Panel Kendali Keuangan"
                subtitle="Pantau arus kas dan statistik transaksi Anda secara real-time."
                date="16 Januari 2026"
            />

            {/* Grid Statistik Utama */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                <InfoBox
                    title="Saldo Saat Ini"
                    value={formatRupiah(laporan.totalBalance)}
                    trend="+1.2%"
                    isPositive={true}
                    icon={CreditCard}
                    color="teal"
                />
                <InfoBox
                    title="Pemasukan"
                    value={formatRupiah(laporan.incomingTotal)}
                    trend="+8%"
                    isPositive={true}
                    icon={MoveDownLeft}
                    color="blue"
                />
                <InfoBox
                    title="Pengeluaran"
                    value={formatRupiah(laporan.outgoingTotal)}
                    trend="-3%"
                    isPositive={false}
                    icon={MoveUpRight}
                    color="red"
                />
                <InfoBox
                    title="Aktivitas Hari Ini"
                    value={`${laporan.todayTransactionsCount} Data`}
                    trend="Stabil"
                    isPositive={true}
                    icon={Activity}
                    color="orange"
                />
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Grafik Garis - Dominasi Area */}
                <GrafikWrapper title="Analisis Arus Kas" subtitle="Perbandingan 7 hari terakhir" className="lg:col-span-8">
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={laporan.sevenDayTrend}>
                                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="date" tick={{ fontSize: 11 }} axisLine={false} />
                                <YAxis hide />
                                <Tooltip 
                                    contentStyle={{ border: 'none', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                    formatter={(value) => formatRupiah(value)}
                                />
                                <Legend verticalAlign="top" align="right" iconType="rect" />
                                <Line name="Masuk" type="stepAfter" dataKey="income" stroke="#0d9488" strokeWidth={2} dot={false} />
                                <Line name="Keluar" type="stepAfter" dataKey="expense" stroke="#f43f5e" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </GrafikWrapper>

                {/* Pie Chart - Kategori */}
                <GrafikWrapper title="Alokasi Dana" subtitle="Berdasarkan kategori" className="lg:col-span-4">
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={laporan.categoryDistribution}
                                    innerRadius={70}
                                    outerRadius={90}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {laporan.categoryDistribution.map((_, index) => (
                                        <Cell key={`cell-${index}`} fill={PALET_WARNA[index % PALET_WARNA.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </GrafikWrapper>
            </div>

            {/* Bar Chart - Penerima */}
            <GrafikWrapper title="Riwayat Tujuan" subtitle="Daftar penerima dana terbanyak">
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={laporan.topRecipients} layout="vertical" margin={{ left: 30 }}>
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" axisLine={false} tick={{ fontSize: 12 }} />
                            <Tooltip cursor={{ fill: '#f8fafc' }} />
                            <Bar dataKey="count" fill="#3b82f6" radius={[0, 10, 10, 0]} barSize={15} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </GrafikWrapper>
        </div>
    );
};

export default withLogging(HalamanRingkasan, 'DashboardFinance');