export const initialItems = [
  { id: 1, code: 'BRG-0001', name: 'Biji Kopi Arabika', category: 'Bahan Baku', unit: 'kg', stock: 18, min: 10, price: 145000, supplier: 'Kopi Nusantara', status: 'Aman' },
  { id: 2, code: 'BRG-0002', name: 'Susu Fresh Milk', category: 'Bahan Baku', unit: 'liter', stock: 7, min: 12, price: 22000, supplier: 'Susu Segar Jaya', status: 'Menipis' },
  { id: 3, code: 'BRG-0003', name: 'Sirup Vanilla', category: 'Bahan Baku', unit: 'botol', stock: 14, min: 5, price: 68000, supplier: 'Rasa Prima', status: 'Aman' },
  { id: 4, code: 'BRG-0004', name: 'Gula Aren Cair', category: 'Bahan Baku', unit: 'liter', stock: 4, min: 8, price: 42000, supplier: 'Rasa Prima', status: 'Menipis' },
  { id: 5, code: 'BRG-0005', name: 'Cup 12 oz', category: 'Kemasan', unit: 'pcs', stock: 860, min: 300, price: 650, supplier: 'Kemasan Kita', status: 'Aman' },
  { id: 6, code: 'BRG-0006', name: 'Tutup Cup 12 oz', category: 'Kemasan', unit: 'pcs', stock: 240, min: 300, price: 280, supplier: 'Kemasan Kita', status: 'Menipis' },
  { id: 7, code: 'BRG-0007', name: 'Cokelat Bubuk', category: 'Bahan Baku', unit: 'kg', stock: 9, min: 4, price: 95000, supplier: 'Rasa Prima', status: 'Aman' },
  { id: 8, code: 'BRG-0008', name: 'Tisu Makan', category: 'Operasional', unit: 'pack', stock: 32, min: 10, price: 12000, supplier: 'Kebutuhan Cafe', status: 'Aman' },
]
export const initialAssets = [
  { id: 1, code: 'INV-0001', name: 'Mesin Espresso', category: 'Peralatan Bar', qty: 1, condition: 'Baik', location: 'Area Barista', purchase: '2025-02-12' },
  { id: 2, code: 'INV-0002', name: 'Coffee Grinder', category: 'Peralatan Bar', qty: 2, condition: 'Baik', location: 'Area Barista', purchase: '2025-02-12' },
  { id: 3, code: 'INV-0003', name: 'Blender Komersial', category: 'Peralatan Bar', qty: 1, condition: 'Perlu Perbaikan', location: 'Area Barista', purchase: '2025-03-03' },
  { id: 4, code: 'INV-0004', name: 'Meja Cafe', category: 'Furniture', qty: 12, condition: 'Baik', location: 'Area Pelanggan', purchase: '2024-11-20' },
  { id: 5, code: 'INV-0005', name: 'Kursi Cafe', category: 'Furniture', qty: 36, condition: 'Baik', location: 'Area Pelanggan', purchase: '2024-11-20' },
  { id: 6, code: 'INV-0006', name: 'Kulkas Display', category: 'Elektronik', qty: 1, condition: 'Rusak', location: 'Area Kasir', purchase: '2024-08-17' },
]
export const initialSuppliers = [
  { id: 1, name: 'Kopi Nusantara', contact: '0812-5550-1100', email: 'halo@kopinusantara.id', category: 'Biji kopi' },
  { id: 2, name: 'Susu Segar Jaya', contact: '0813-4400-2200', email: 'order@sususegar.id', category: 'Produk susu' },
  { id: 3, name: 'Rasa Prima', contact: '0812-6600-3300', email: 'sales@rasaprima.id', category: 'Sirup & bahan' },
  { id: 4, name: 'Kemasan Kita', contact: '0811-2200-4400', email: 'cs@kemasankita.id', category: 'Kemasan' },
  { id: 5, name: 'Kebutuhan Cafe', contact: '0812-3300-5500', email: 'info@kebutuhancafe.id', category: 'Perlengkapan operasional' },
]
export const initialTransactions = [
  { id: 'TRX-0284', date: '2026-10-16', item: 'Biji Kopi Arabika', type: 'Masuk', qty: 10, unit: 'kg', user: 'Raka Pratama', note: 'Restock mingguan' },
  { id: 'TRX-0283', date: '2026-10-16', item: 'Susu Fresh Milk', type: 'Keluar', qty: 5, unit: 'liter', user: 'Nadia Putri', note: 'Pemakaian operasional' },
  { id: 'TRX-0282', date: '2026-10-15', item: 'Cup 12 oz', type: 'Keluar', qty: 120, unit: 'pcs', user: 'Nadia Putri', note: 'Pemakaian harian' },
  { id: 'TRX-0281', date: '2026-10-15', item: 'Gula Aren Cair', type: 'Masuk', qty: 6, unit: 'liter', user: 'Raka Pratama', note: 'Pembelian supplier' },
  { id: 'TRX-0280', date: '2026-10-14', item: 'Sirup Vanilla', type: 'Keluar', qty: 2, unit: 'botol', user: 'Nadia Putri', note: 'Pemakaian operasional' },
]
export const chartData = [
  { day: '10 Okt', masuk: 28, keluar: 18 }, { day: '11 Okt', masuk: 18, keluar: 24 },
  { day: '12 Okt', masuk: 34, keluar: 22 }, { day: '13 Okt', masuk: 24, keluar: 31 },
  { day: '14 Okt', masuk: 40, keluar: 25 }, { day: '15 Okt', masuk: 29, keluar: 34 },
  { day: '16 Okt', masuk: 36, keluar: 21 },
]
export const initialUsers = [
  { id: 1, name: 'Muhammad Nadhif', email: 'Nadhif@kopiin.id', role: 'Admin', status: 'Aktif' },
  { id: 2, name: 'Raka Pratama', email: 'raka@kopiin.id', role: 'Petugas', status: 'Aktif' },
  { id: 3, name: 'Nadia Putri', email: 'nadia@kopiin.id', role: 'Petugas', status: 'Aktif' },
  { id: 4, name: 'Dimas Saputra', email: 'dimas@kopiin.id', role: 'Pemilik', status: 'Aktif' },
]
