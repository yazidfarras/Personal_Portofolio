# Cara pasang foto Anda di web (Opsi 01 — Clean)

Hanya perlu **satu file**. Tidak perlu mengubah kode sama sekali.

## Langkah

1. Siapkan foto Anda — disarankan **persegi (1:1) atau 4:5**, resolusi minimal 800×1000px.
2. Ganti nama file Anda menjadi:

   ```
   portrait.jpg
   ```

3. Timpa file ini di project:

   ```
   src/assets/portrait.jpg
   ```

4. Jalankan `npm run build` (atau biarkan preview otomatis). Selesai.

Foto dipasang dengan `object-cover`, jadi berapa pun rasio gambar Anda, **tidak akan pernah gepeng atau melar** — hanya bagian tengah yang ditampilkan.

## Di mana foto itu muncul (Opsi 01)

| Halaman | Lokasi | Gaya |
| --- | --- | --- |
| **Home** | Kolom kanan hero, di bawah objek 3D | Kartu ID kecil ("Now printing") |
| **Home** | Bagian "02 — The short version" | Cetak besar 4:5 dengan bingkai tinta kedua |
| **About** | Kolom kanan, di bawah teks bio | Cetak besar 4:5 + keterangan foto |

Di **Opsi 02 (Monograph)** foto juga otomatis dipakai di halaman About.

## Kalau ingin ubah teks keterangan

Buka `src/lib/content.ts`, cari blok `PORTRAIT` di bagian atas:

```ts
export const PORTRAIT = {
  src: portraitImg,
  alt: "Portrait of Rui Alves",       // teks untuk pembaca layar
  caption: "Rui Alves — Porto, 2025", // tulisan di bawah foto
  fig: "fig. 02 — the developer",
} as const;
```

Ubah `alt` dan `caption` sesuai kebutuhan.

## Kalau ingin format lain (`.png` / `.webp`)

Ganti satu baris import di `src/lib/content.ts`:

```ts
import portraitImg from "../assets/portrait.png"; // atau .webp
```

lalu letakkan `portrait.png` di folder `src/assets/`.

## Komponen yang bisa dipakai ulang

Foto ditampilkan lewat komponen `src/components/Portrait.tsx` dengan tiga varian:

```tsx
<Portrait variant="plate"  caption="Rui Alves — Porto, PT" /> // cetak besar
<Portrait variant="badge" />                                  // kartu ID kecil
<Portrait variant="avatar" />                                 // bulat kecil
```

Mau menambah foto di halaman lain? Cukup panggil komponen itu.
