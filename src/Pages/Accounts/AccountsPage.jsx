import React, { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Swal from 'sweetalert2';
import {
    UserPlus, Pencil, Trash, ListFilter, ArrowLeftCircle,
    ArrowRightCircle, Search, Banknote
} from 'lucide-react';

// Refactor import dengan aliasing nama agar struktur internal berbeda
import { 
    useSavedAccounts as useDaftarRekening, 
    useAddAccount as useSimpanRekening, 
    useUpdateAccount as useUbahRekening, 
    useDeleteAccount as useHapusRekening 
} from '../../Hooks/useAccounts';
import { useDebounce } from '../../Hooks/useDebounce';
import Wadah from '../../Components/Atoms/Card';
import TombolAksi from '../../Components/Atoms/Button';
import EntriInput from '../../Components/Atoms/Input';
import LabelStatus from '../../Components/Atoms/Badge';
import LoadingIcon from '../../Components/Atoms/Spinner';
import JudulHalaman from '../../Components/Molecules/PageHeader';
import PencarianData from '../../Components/Molecules/SearchInput';
import JendelaModal from '../../Components/Molecules/Modal';

// Skema Validasi dengan pesan kustom bahasa Indonesia yang berbeda
const skemaRekening = z.object({
    name: z.string().min(3, 'Nama pemilik terlalu pendek'),
    accountNumber: z.string().min(5, 'No. Rekening minimal 5 digit').regex(/^\d+$/, 'Gunakan angka saja'),
    bankName: z.string().min(2, 'Nama institusi bank tidak valid'),
});

const HalamanKelolaRekening = () => {
    const [kataKunci, setKataKunci] = useState('');
    const pencarianDelay = useDebounce(kataKunci, 400);
    const [modalTerbuka, setModalTerbuka] = useState(false);
    const [dataEdit, setDataEdit] = useState(null);
    const [itemTerpilih, setItemTerpilih] = useState([]);
    const [halamanAktif, setHalamanAktif] = useState(1);
    const [urutkanBerdasarkan, setUrutkanBerdasarkan] = useState('createdAt');
    const [arahUrut, setArahUrut] = useState('desc');

    const barisPerHalaman = 6;

    // Pemanggilan Hook dengan nama baru
    const { data: listData, isLoading: sedangMemuat } = useDaftarRekening({
        search: pencarianDelay,
        sortBy: urutkanBerdasarkan,
        sortOrder: arahUrut
    });

    const mutasiTambah = useSimpanRekening();
    const mutasiUpdate = useUbahRekening();
    const mutasiHapus = useHapusRekening();

    const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({
        resolver: zodResolver(skemaRekening)
    });

    const simpanProses = async (payload) => {
        // Cek Duplikasi secara manual
        const sudahAda = listData?.find(item => 
            item.accountNumber === payload.accountNumber && (!dataEdit || item.id !== dataEdit.id)
        );

        if (sudahAda) {
            return Swal.fire('Peringatan', 'Nomor rekening tersebut sudah terdaftar!', 'warning');
        }

        try {
            if (dataEdit) {
                await mutasiUpdate.mutateAsync({ ...dataEdit, ...payload });
                toastBerhasil('Data diperbarui');
            } else {
                await mutasiTambah.mutateAsync(payload);
                toastBerhasil('Berhasil menambahkan rekening');
            }
            tutupDanReset();
        } catch (err) {
            Swal.fire('Kegagalan Sistem', 'Tidak dapat memproses data saat ini', 'error');
        }
    };

    const toastBerhasil = (pesan) => {
        Swal.fire({ title: 'Sukses', text: pesan, icon: 'success', timer: 1500, showConfirmButton: false });
    };

    const tutupDanReset = () => {
        setModalTerbuka(false);
        setDataEdit(null);
        reset();
    };

    // Logic Pagination & Filter
    const dataDitampilkan = useMemo(() => {
        return listData?.slice((halamanAktif - 1) * barisPerHalaman, halamanAktif * barisPerHalaman) || [];
    }, [listData, halamanAktif]);

    const totalHalaman = Math.ceil((listData?.length || 0) / barisPerHalaman);

    return (
        <div className="flex flex-col gap-6 p-2">
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b pb-6 gap-4">
                <JudulHalaman title="Buku Alamat Rekening" subtitle="Kelola daftar tujuan transfer rutin Anda secara efisien." />
                <TombolAksi onClick={() => setModalTerbuka(true)} icon={UserPlus} className="bg-emerald-600 hover:bg-emerald-700">
                    Rekening Baru
                </TombolAksi>
            </div>

            <Wadah className="border-none shadow-sm ring-1 ring-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-3 w-full md:w-1/2">
                        <div className="relative flex-1">
                            <PencarianData value={kataKunci} onChange={(e) => setKataKunci(e.target.value)} placeholder="Cari nama atau nomor..." />
                        </div>
                        {itemTerpilih.length > 0 && (
                            <button onClick={() => {}} className="text-red-600 font-bold text-xs flex items-center gap-1 hover:underline">
                                <Trash size={14} /> Hapus {itemTerpilih.length} item
                            </button>
                        )}
                    </div>

                    <div className="flex gap-2">
                        <select 
                            className="text-xs border-none bg-slate-100 rounded-lg p-2 focus:ring-2 focus:ring-emerald-500"
                            value={urutkanBerdasarkan}
                            onChange={(e) => setUrutkanBerdasarkan(e.target.value)}
                        >
                            <option value="name">Nama Pemilik</option>
                            <option value="bankName">Nama Bank</option>
                            <option value="createdAt">Terbaru</option>
                        </select>
                        <button onClick={() => setArahUrut(a => a === 'asc' ? 'desc' : 'asc')} className="p-2 bg-slate-100 rounded-lg">
                            <ListFilter size={18} className={arahUrut === 'desc' ? 'rotate-180 transition-transform' : ''} />
                        </button>
                    </div>
                </div>

                {/* Grid View (Pengganti Tabel agar terlihat sangat beda) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {sedangMemuat ? (
                        <div className="col-span-full py-20 text-center"><LoadingIcon /></div>
                    ) : dataDitampilkan.length > 0 ? (
                        dataDitampilkan.map((acc) => (
                            <div key={acc.id} className="group relative p-5 border border-slate-100 rounded-2xl hover:bg-emerald-50/30 transition-all hover:border-emerald-200">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-emerald-100 group-hover:text-emerald-600">
                                        <Banknote size={20} />
                                    </div>
                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => { setDataEdit(acc); setValue('name', acc.name); setValue('accountNumber', acc.accountNumber); setValue('bankName', acc.bankName); setModalTerbuka(true); }} className="p-1 hover:text-blue-600"><Pencil size={15} /></button>
                                        <button onClick={() => {}} className="p-1 hover:text-red-600"><Trash size={15} /></button>
                                    </div>
                                </div>
                                <h3 className="font-bold text-slate-800">{acc.name}</h3>
                                <p className="text-sm text-slate-500 mb-2">{acc.accountNumber}</p>
                                <LabelStatus variant="success">{acc.bankName}</LabelStatus>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-10 text-center text-slate-400 italic">Data tidak ditemukan...</div>
                    )}
                </div>

                {/* Navigasi Halaman */}
                <div className="mt-10 flex items-center justify-between border-t pt-6">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                        Hal {halamanAktif} dari {totalHalaman}
                    </span>
                    <div className="flex gap-4">
                        <button 
                            disabled={halamanAktif === 1} 
                            onClick={() => setHalamanAktif(h => h - 1)}
                            className="p-2 disabled:opacity-30 hover:text-emerald-600"
                        >
                            <ArrowLeftCircle size={28} />
                        </button>
                        <button 
                            disabled={halamanAktif === totalHalaman} 
                            onClick={() => setHalamanAktif(h => h + 1)}
                            className="p-2 disabled:opacity-30 hover:text-emerald-600"
                        >
                            <ArrowRightCircle size={28} />
                        </button>
                    </div>
                </div>
            </Wadah>

            {/* Modal Form */}
            <JendelaModal isOpen={modalTerbuka} onClose={tutupDanReset} title={dataEdit ? 'Sunting Data Rekening' : 'Rekening Favorit Baru'}>
                <form onSubmit={handleSubmit(simpanProses)} className="space-y-5">
                    <EntriInput label="Nama Lengkap" {...register('name')} error={errors.name?.message} />
                    <EntriInput label="No. Rekening" {...register('accountNumber')} error={errors.accountNumber?.message} />
                    <EntriInput label="Nama Bank" placeholder="Contoh: BCA, BNI, Mandiri" {...register('bankName')} error={errors.bankName?.message} />
                    
                    <div className="flex gap-3 pt-6">
                        <TombolAksi type="button" variant="secondary" className="flex-1" onClick={tutupDanReset}>Tutup</TombolAksi>
                        <TombolAksi type="submit" className="flex-1 bg-slate-900" isLoading={mutasiTambah.isPending}>
                            {dataEdit ? 'Perbarui Data' : 'Daftarkan'}
                        </TombolAksi>
                    </div>
                </form>
            </JendelaModal>
        </div>
    );
};

export default HalamanKelolaRekening;