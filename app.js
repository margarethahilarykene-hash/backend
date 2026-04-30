const express = require('express');
const pool = require('./database');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/movies', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM movie');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mengambil data movie' });
  }
});

app.get('/movies/search', async (req, res) => {
  try {
    const { judul, sutradara } = req.query;

    if (!judul && !sutradara) {
      return res.status(400).json({ error: 'Harap sertakan query judul atau sutradara' });
    }

    const conditions = [];
    const values = [];

    if (judul) {
      conditions.push('judul LIKE ?');
      values.push(`%${judul}%`);
    }
    if (sutradara) {
      conditions.push('sutradara LIKE ?');
      values.push(`%${sutradara}%`);
    }

    const sql = `SELECT * FROM movie WHERE ${conditions.join(' OR ')}`;
    const [rows] = await pool.execute(sql, values);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mencari data movie' });
  }
});

app.post('/movies', async (req, res) => {
  try {
    const { judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover } = req.body;

    if (!judul || !tahun_rilis || !sutradara) {
      return res.status(400).json({ error: 'judul, tahun_rilis, dan sutradara wajib diisi' });
    }

    const [result] = await pool.execute(
      'INSERT INTO movie (judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [judul, tahun_rilis, sutradara, sinopsis || null, rating || null, bahasa || null, cover || null]
    );

    res.status(201).json({ id_film: result.insertId, judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal menambahkan data movie' });
  }
});

app.put('/movies/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover } = req.body;

    const fields = [];
    const values = [];

    if (judul !== undefined) {
      fields.push('judul = ?');
      values.push(judul);
    }
    if (tahun_rilis !== undefined) {
      fields.push('tahun_rilis = ?');
      values.push(tahun_rilis);
    }
    if (sutradara !== undefined) {
      fields.push('sutradara = ?');
      values.push(sutradara);
    }
    if (sinopsis !== undefined) {
      fields.push('sinopsis = ?');
      values.push(sinopsis);
    }
    if (rating !== undefined) {
      fields.push('rating = ?');
      values.push(rating);
    }
    if (bahasa !== undefined) {
      fields.push('bahasa = ?');
      values.push(bahasa);
    }
    if (cover !== undefined) {
      fields.push('cover = ?');
      values.push(cover);
    }

    if (fields.length === 0) {
      return res.status(400).json({ error: 'Tidak ada data yang diubah' });
    }

    values.push(id);
    const sql = `UPDATE movie SET ${fields.join(', ')} WHERE id_film = ?`;
    const [result] = await pool.execute(sql, values);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Movie dengan id_film tersebut tidak ditemukan' });
    }

    res.json({ message: 'Data movie berhasil diperbarui' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal memperbarui data movie' });
  }
});

app.delete('/movies/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.execute('DELETE FROM movie WHERE id_film = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Movie dengan id_film tersebut tidak ditemukan' });
    }

    res.json({ message: 'Data movie berhasil dihapus' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal menghapus data movie' });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
