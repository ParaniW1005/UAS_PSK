import Swal from 'sweetalert2';
import notifKecil from 'react-hot-toast'; // Melakukan alias pada import

export const pemicuDialog = {
    berhasil: (judul, deskripsi) => {
        return Swal.fire({
            title: judul,
            text: deskripsi,
            icon: 'success',
            confirmButtonColor: '#8b5cf6', // Warna Violet
            padding: '2rem',
            customClass: {
                popup: 'rounded-3xl',
                confirmButton: 'rounded-xl px-6 py-2.5 font-bold'
            }
        });
    },
    gagal: (judul, deskripsi) => {
        return Swal.fire({
            title: judul,
            text: deskripsi,
            icon: 'error',
            confirmButtonColor: '#f43f5e', // Warna Rose
            customClass: {
                popup: 'rounded-3xl'
            }
        });
    },
    konfirmasi: (judul, deskripsi, teksYa = 'Lanjutkan', teksTidak = 'Kembali') => {
        return Swal.fire({
            title: judul,
            text: deskripsi,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#8b5cf6',
            cancelButtonColor: '#64748b', // Warna Slate
            confirmButtonText: teksYa,
            cancelButtonText: teksTidak,
            reverseButtons: true,
            customClass: {
                popup: 'rounded-3xl',
                confirmButton: 'rounded-xl px-5 py-2',
                cancelButton: 'rounded-xl px-5 py-2'
            }
        });
    }
};

export const pemicuToast = {
    sukses: (pesan) => notifKecil.success(pesan, {
        duration: 3000,
        style: {
            borderRadius: '16px',
            background: '#1e293b', // Slate 800
            color: '#f8fafc',
            fontSize: '14px',
            fontWeight: '600',
            padding: '12px 20px',
        },
    }),
    error: (pesan) => notifKecil.error(pesan, {
        style: {
            borderRadius: '16px',
            background: '#f43f5e',
            color: '#fff',
            fontSize: '14px',
            fontWeight: '600',
        },
    }),
};