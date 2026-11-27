import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/navbar';
import './App.css';

function App() {
  const [activeMenu, setActiveMenu] = useState('list');
  const [siswa, setSiswa] = useState([]);
  const [formData, setFormData] = useState({
    kode_siswa: '',
    nama_siswa: '',
    alamat_siswa: '',
    tgl_lahir: '',
    jurusan: ''
  });

  const API_URL = 'http://localhost:3030/Api/Siswa';

  // Ambil data siswa (Read)
  const fetchSiswa = async () => {
    try {
      const response = await axios.get(API_URL);
      setSiswa(response.data);
    } catch (error) {
      console.error('Gagal mengambil data:', error);
    }
  };

  useEffect(() => {
    fetchSiswa();
  }, []);

  // Handle perubahan input form
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Tambah data siswa (Create)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, formData);
      setFormData({ kode_siswa: '', nama_siswa: '', alamat_siswa: '', tgl_lahir: '', jurusan: '' });
      await fetchSiswa();
      alert('Data berhasil ditambahkan!');
      setActiveMenu('list');
    } catch (error) {
      console.error('Gagal menambah data:', error);
      alert('Gagal menambah data. Pastikan Kode Siswa belum terdaftar.');
    }
  };

  // Hapus data siswa (Delete)
  const handleDelete = async (kode_siswa) => {
    if (window.confirm(`Yakin ingin menghapus data dengan Kode Siswa ${kode_siswa}?`)) {
      try {
        await axios.delete(`${API_URL}/${kode_siswa}`);
        fetchSiswa();
      } catch (error) {
        console.error('Gagal menghapus data:', error);
      }
    }
  };

  return (
    <div style={{ minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Navbar
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        totalSiswa={siswa.length}
      />

      <main style={{ maxWidth: '900px', margin: '30px auto', padding: '0 20px' }}>
        {activeMenu === 'tambah' ? (
          <div>
            <h2 style={{ marginBottom: '16px' }}>Tambah Data Siswa</h2>

            <form
              onSubmit={handleSubmit}
              style={{
                display: 'grid',
                gap: '12px',
                marginBottom: '30px',
                padding: '20px',
                border: '1px solid #374151',
                borderRadius: '8px'
              }}
            >
              <input
                type="text"
                name="kode_siswa"
                placeholder="Kode Siswa"
                value={formData.kode_siswa}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="nama_siswa"
                placeholder="Nama Lengkap"
                value={formData.nama_siswa}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="alamat_siswa"
                placeholder="Alamat"
                value={formData.alamat_siswa}
                onChange={handleChange}
                required
              />
              <div style={{ display: 'grid', gap: '4px' }}>
                <label htmlFor="tgl_lahir" style={{ fontSize: '0.85rem', opacity: 0.85 }}>
                  Tanggal Lahir
                </label>
                <input
                  id="tgl_lahir"
                  type="date"
                  name="tgl_lahir"
                  value={formData.tgl_lahir}
                  onChange={handleChange}
                  required
                />
              </div>
              <input
                type="text"
                name="jurusan"
                placeholder="Jurusan"
                value={formData.jurusan}
                onChange={handleChange}
                required
              />
              <button
                type="submit"
                style={{
                  padding: '10px',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                Tambah Siswa
              </button>
            </form>
          </div>
        ) : (
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px'
              }}
            >
              <h2 style={{ margin: 0 }}>Daftar Siswa</h2>
              <button
                type="button"
                onClick={() => setActiveMenu('tambah')}
                style={{
                  padding: '8px 14px',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                + Tambah Siswa
              </button>
            </div>

            <table
              border="1"
              cellPadding="10"
              style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}
            >
              <thead style={{ backgroundColor: '#1f2937', color: '#f9fafb' }}>
                <tr>
                  <th>Kode Siswa</th>
                  <th>Nama Lengkap</th>
                  <th>Alamat</th>
                  <th>Tanggal Lahir</th>
                  <th>Jurusan</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {siswa.length > 0 ? (
                  siswa.map((ssw) => (
                    <tr key={ssw.kode_siswa}>
                      <td>{ssw.kode_siswa}</td>
                      <td>{ssw.nama_siswa}</td>
                      <td>{ssw.alamat_siswa}</td>
                      <td>{ssw.tgl_lahir ? ssw.tgl_lahir.split('T')[0] : ''}</td>
                      <td>{ssw.jurusan}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => handleDelete(ssw.nim)}
                          style={{
                            backgroundColor: '#dc2626',
                            color: 'white',
                            border: 'none',
                            padding: '6px 12px',
                            borderRadius: '4px',
                            cursor: 'pointer'
                          }}
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center' }}>
                      Belum ada data siswa.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;