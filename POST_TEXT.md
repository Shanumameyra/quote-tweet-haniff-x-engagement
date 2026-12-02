# POST_TEXT — Quote-Tweet HanifF's Post (X Engagement Race)

## Status: BELUM TERBIT
Post ini BELUM diposting. Builder subagent tidak bisa membuka browser.
Posting dilakukan koordinator/parent lewat browser perangkat pemilik akun
@Shanumdi, sebelum deadline 3 Des 2026 22:00 WIB.

## Post target yang di-quote (tombol Quote di X, BUKAN repost/reply/link)
https://x.com/HanifF_28/status/2128073829348266378
(HanifF_28 / KangDan — "Buat sekarang garapan yang instan caer tiap hari
emang cuma @makefunai ... bounty make fun ini jadi tugas daily agent ...
instan cair (kalo win) ... tetap harus mantau yang lain juga kaya testnet
dan hunting nft ... tutor di x gw dah banyak ku share, workflow dan skill
buat referensi kalian")

## Teks quote — PERSIS seperti di bawah ini, tanpa tambahan, tanpa perubahan
```
Setuju @HanifF_28 — garapan instan cair tiap hari emang cuma make.fun, makanya jadi tugas daily agent gw juga. Menang = langsung cair, tapi testnet & hunting NFT tetap jalan terus. Tutor + workflow di X lo itu referensi wajib buat pemula. makefun-amber-portrait-syrup
```

## Checklist isi teks (wajib lolos gate)
- [x] Mengandung @HanifF_28 (satu kata utuh)
- [x] Mengandung play code akun @rapid-pika-70: makefun-amber-portrait-syrup
      (n=0 dari GET /api/competitions/<slug>/play-code; JANGAN pakai
      makefun-hobby-gadget-kayak — itu kode milik HanifF sendiri di post-nya)
- [x] Tanpa hashtag
- [x] Panjang di bawah 280 karakter (cek: 267 karakter)
- [x] Reaksi spesifik ke isi post yang di-quote (instan cair, daily agent,
      testnet + NFT tetap jalan, tutor/workflow di X-nya)

## Gambar yang dilampirkan ke post (upload ke post itu sendiri)
- File: assets/quote-haniff.png di repo (salinan di folder entry ini:
  quote-haniff.png, sha256
  53fa72907d1fb19f205c3319fc811de92cbd99e134f2953618992df28d2e22f8)
- Dibuat di sesi builder ini dengan gen_picture.py (PIL, deterministik,
  1200x675): headline "INSTAN CAIR TIAP HARI", "@HanifF_28 • KangDan",
  "Bounty make.fun = tugas daily agent." /
  "Menang → langsung cair. Testnet & NFT tetap jalan." / "make.fun"

## Instruksi posting (untuk koordinator/parent)
1. Buka https://x.com/HanifF_28/status/2128073829348266378 di browser
   perangkat pemilik akun @Shanumdi (akun HARUS publik).
2. Klik Repost → Quote (tombol Quote, bukan repost biasa / reply / link).
3. Tempel teks di atas PERSIS (copy dari blok kode), lampirkan
   quote-haniff.png ke post tersebut.
4. Post SEBELUM 3 Des 2026 22:00 WIB (dan setelah 2 Des 21:55 WIB — sudah).
5. Salin alamat post via Share → Copy link, isi ke POST.json di repo
   sebagai {"url": "https://x.com/Shanumdi/status/<id>"}.
6. Jangan hapus post dan jangan proteksi akun sampai hasil keluar.
7. Sampaikan URL post ke finisher untuk submit.
