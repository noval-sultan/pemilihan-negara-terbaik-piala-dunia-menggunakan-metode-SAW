-- =============================================
-- 1. Tabel kriteria
-- =============================================
CREATE TABLE IF NOT EXISTS kriteria (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    bobot DECIMAL(5,2) NOT NULL CHECK (bobot >= 0 AND bobot <= 1),
    jenis VARCHAR(10) NOT NULL CHECK (jenis IN ('benefit', 'cost')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- 2. Tabel alternatif (negara)
-- =============================================
CREATE TABLE IF NOT EXISTS alternatif (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    rank INT NOT NULL,
    gol INT NOT NULL,
    kebobolan INT NOT NULL,
    prestasi INT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- Fungsi untuk update updated_at (buat/replace aman)
-- =============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =============================================
-- Hapus trigger yang sudah ada (jika ada) sebelum membuat baru
-- =============================================
DROP TRIGGER IF EXISTS update_kriteria_updated_at ON kriteria;
DROP TRIGGER IF EXISTS update_alternatif_updated_at ON alternatif;

-- Buat trigger baru
CREATE TRIGGER update_kriteria_updated_at
    BEFORE UPDATE ON kriteria
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_alternatif_updated_at
    BEFORE UPDATE ON alternatif
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================
-- Data awal (seed) – UPSERT dengan ON CONFLICT
-- =============================================
INSERT INTO kriteria (id, nama, bobot, jenis) VALUES
(1, 'Rank (Peringkat FIFA)', 0.30, 'cost'),
(2, 'Gol (Total Gol di Piala Dunia)', 0.20, 'benefit'),
(3, 'Kebobolan (Total Gol Kemasukan)', 0.20, 'cost'),
(4, 'Prestasi (Jumlah Gelar Juara Dunia)', 0.30, 'benefit')
ON CONFLICT (id) DO UPDATE SET
    nama = EXCLUDED.nama,
    bobot = EXCLUDED.bobot,
    jenis = EXCLUDED.jenis;

INSERT INTO alternatif (id, nama, rank, gol, kebobolan, prestasi) VALUES
(1, 'Brasil', 1, 229, 105, 5),
(2, 'Jerman', 11, 226, 125, 4),
(3, 'Argentina', 2, 144, 93, 3),
(4, 'Perancis', 3, 136, 85, 2),
(5, 'Italia', 8, 128, 77, 4),
(6, 'Spanyol', 10, 108, 74, 1),
(7, 'Inggris', 4, 104, 68, 1),
(8, 'Belanda', 6, 96, 66, 0),
(9, 'Portugal', 9, 61, 41, 0),
(10, 'Uruguay', 15, 89, 57, 2),
(11, 'Belgia', 5, 69, 41, 0),
(12, 'Kroasia', 7, 36, 29, 0),
(13, 'Meksiko', 12, 66, 63, 0),
(14, 'Amerika Serikat', 13, 43, 52, 0),
(15, 'Denmark', 14, 39, 41, 0)
ON CONFLICT (id) DO UPDATE SET
    nama = EXCLUDED.nama,
    rank = EXCLUDED.rank,
    gol = EXCLUDED.gol,
    kebobolan = EXCLUDED.kebobolan,
    prestasi = EXCLUDED.prestasi;

-- =============================================
-- Reset sequence (opsional, aman dijalankan berulang)
-- =============================================
SELECT setval('kriteria_id_seq', COALESCE((SELECT MAX(id) FROM kriteria), 1));
SELECT setval('alternatif_id_seq', COALESCE((SELECT MAX(id) FROM alternatif), 1));