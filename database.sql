-- Membuat database baru bernama sinema_jayakarta
CREATE DATABASE IF NOT EXISTS sinema_jayakarta;

-- Menggunakan database sinema_jayakarta
USE sinema_jayakarta;

-- Membuat tabel movie
CREATE TABLE movie (
    id_film INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(255) NOT NULL,
    tahun_rilis YEAR NOT NULL,
    sutradara VARCHAR(255) NOT NULL,
    sinopsis TEXT,
    rating DECIMAL(3,1),
    bahasa VARCHAR(50),
    cover LONGTEXT
);

-- Menambahkan index untuk pencarian di semua kolom
CREATE INDEX idx_judul ON movie (judul);
CREATE INDEX idx_tahun_rilis ON movie (tahun_rilis);
CREATE INDEX idx_sutradara ON movie (sutradara);
CREATE FULLTEXT INDEX idx_sinopsis ON movie (sinopsis);
CREATE INDEX idx_rating ON movie (rating);
CREATE INDEX idx_bahasa ON movie (bahasa);