const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let barang = [
  { id: 1, nama: 'Kopi Arabica', stok: 20, harga: 25000 },
  { id: 2, nama: 'Susu Full Cream', stok: 15, harga: 18000 }
];

app.get('/api/barang', (req, res) => {
  res.json(barang);
});

app.post('/api/barang', (req, res) => {
  const newItem = {
    id: Date.now(),
    nama: req.body.nama,
    stok: req.body.stok,
    harga: req.body.harga
  };
  barang.push(newItem);
  res.status(201).json(newItem);
});

app.delete('/api/barang/:id', (req, res) => {
  barang = barang.filter(b => b.id != req.params.id);
  res.json({ message: 'Barang dihapus' });
});

app.listen(3000, () => {
  console.log('Backend Kopi-In jalan di http://localhost:3000');
});
