
import { subDays, format } from 'date-fns';

// 1. Initial Data
const initialAccounts = [
    { id: 1, name: "Budi Santoso", accountNumber: "1234567890", bankName: "BCA", createdAt: "2024-01-01" },
    { id: 2, name: "Ani Wijaya", accountNumber: "2345678901", bankName: "Mandiri", createdAt: "2024-01-05" },
    { id: 3, name: "Candra Kirana", accountNumber: "3456789012", bankName: "BNI", createdAt: "2024-01-10" },
    { id: 4, name: "Dedi Setiadi", accountNumber: "4567890123", bankName: "BRI", createdAt: "2024-01-15" },
    { id: 5, name: "Eka Putri", accountNumber: "5678901234", bankName: "Permata", createdAt: "2024-01-20" },
    { id: 6, name: "Fajar Ramadhan", accountNumber: "6789012345", bankName: "CIMB Niaga", createdAt: "2024-02-01" },
    { id: 7, name: "Gita Lestari", accountNumber: "7890123456", bankName: "BCA", createdAt: "2024-02-05" },
    { id: 8, name: "Hadi Kusuma", accountNumber: "8901234567", bankName: "Mandiri", createdAt: "2024-02-10" },
    { id: 9, name: "Indah Permata", accountNumber: "9012345678", bankName: "BNI", createdAt: "2024-02-15" },
    { id: 10, name: "Joko Susilo", accountNumber: "0123456789", bankName: "BRI", createdAt: "2024-02-20" },
    { id: 11, name: "Kartika Sari", accountNumber: "1122334455", bankName: "Permata", createdAt: "2024-03-01" },
    { id: 12, name: "Lukman Hakim", accountNumber: "2233445566", bankName: "CIMB Niaga", createdAt: "2024-03-05" },
    { id: 13, name: "Maya Amelia", accountNumber: "3344556677", bankName: "BCA", createdAt: "2024-03-10" },
    { id: 14, name: "Nanda Pratama", accountNumber: "4455667788", bankName: "Mandiri", createdAt: "2024-03-15" },
    { id: 15, name: "Oki Wahyudi", accountNumber: "5566778899", bankName: "BNI", createdAt: "2024-03-20" },
    { id: 16, name: "Putri Rahayu", accountNumber: "6677889900", bankName: "BRI", createdAt: "2024-03-25" },
    { id: 17, name: "Qori Ananda", accountNumber: "7788990011", bankName: "Permata", createdAt: "2024-04-01" },
    { id: 18, name: "Rizky Fauzi", accountNumber: "8899001122", bankName: "CIMB Niaga", createdAt: "2024-04-05" },
    { id: 19, name: "Sari Dewi", accountNumber: "9900112233", bankName: "BCA", createdAt: "2024-04-10" },
    { id: 20, name: "Tono Saputra", accountNumber: "0011223344", bankName: "Mandiri", createdAt: "2024-04-15" },
];

const categories = ["Transfer", "Top Up", "Pembayaran"];

const initialTransactions = Array.from({ length: 55 }).map((_, i) => {
    const type = i % 3 === 0 ? "Incoming" : "Outgoing";
    const status = i % 10 === 0 ? "Gagal" : i % 8 === 0 ? "Pending" : "Berhasil";
    const category = categories[i % categories.length];
    const date = subDays(new Date(), Math.floor(i / 2));

    return {
        id: i + 1,
        date: format(date, 'yyyy-MM-dd HH:mm:ss'),
        amount: Math.floor(Math.random() * 1000000) + 10000,
        status,
        type,
        category,
        sender: type === "Incoming" ? "External User" : "My Account",
        recipient: type === "Outgoing" ? initialAccounts[i % initialAccounts.length].name : "My Account",
        recipientAccount: type === "Outgoing" ? initialAccounts[i % initialAccounts.length].accountNumber : "9876543210",
        bank: type === "Outgoing" ? initialAccounts[i % initialAccounts.length].bankName : "BCA",
        notes: `${category} transaction #${i + 1}`
    };
});

// 2. Persistence Helper Functions
export const getStoredData = (key, initial) => {
    const saved = localStorage.getItem(key);
    if (!saved) {
        localStorage.setItem(key, JSON.stringify(initial));
        return initial;
    }
    return JSON.parse(saved);
};

export const setStoredData = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};

// Initial Dashboard Stats template
export const initialDashboardDetails = {
    totalBalance: 25450000,
    incomingTotal: 5400000,
    outgoingTotal: 3200000,
    topRecipients: [
        { name: 'Budi Santoso', count: 15 },
        { name: 'Ani Wijaya', count: 12 },
        { name: 'PLN Postpaid', count: 10 },
        { name: 'Gopay Topup', count: 8 },
        { name: 'Indomaret', count: 7 },
    ],
    monthlyComparison: [
        { subject: 'Food', A: 120, B: 110, fullMark: 150 },
        { subject: 'Transport', A: 98, B: 130, fullMark: 150 },
        { subject: 'Utilities', A: 86, B: 130, fullMark: 150 },
        { subject: 'Entertainment', A: 99, B: 100, fullMark: 150 },
        { subject: 'Savings', A: 85, B: 90, fullMark: 150 },
        { subject: 'Others', A: 65, B: 85, fullMark: 150 },
    ]
};

export const transferTemplates = [
    { id: 1, name: "Bayar Kost", recipientName: "Budi Santoso", recipientAccount: "1234567890", bankName: "BCA", amount: 1500000 },
    { id: 2, name: "Kirim Ortu", recipientName: "Ani Wijaya", recipientAccount: "2345678901", bankName: "Mandiri", amount: 2000000 },
    { id: 3, name: "Topup E-wallet", recipientName: "My ShopeePay", recipientAccount: "08123456789", bankName: "SeaBank", amount: 500000 },
];

// Placeholder for legacy exports to avoid breaking imports immediately
export const transactions = initialTransactions;
export const savedAccounts = initialAccounts;
export const dashboardStats = { ...initialDashboardDetails };
