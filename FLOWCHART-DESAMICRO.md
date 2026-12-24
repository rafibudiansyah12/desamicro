# Flowchart DESAMICRO

## 1. Flow Utama Wisatawan

```mermaid
flowchart TD
    A([Mulai]) --> B[Wisatawan membuka DESAMICRO]
    B --> C[Mencari pengalaman atau desa]
    C --> D[Melihat katalog pengalaman]
    D --> E[Memilih pengalaman]
    E --> F[Melihat detail, benefit, rating, host, jadwal, dan peta]
    F --> G{Ingin booking?}
    G -- Tidak --> D
    G -- Ya --> H{Sudah login?}
    H -- Belum --> I[Login atau daftar akun]
    I --> J[Memilih jadwal dan jumlah peserta]
    H -- Sudah --> J
    J --> K{Tambah durasi 1–2 jam?}
    K -- Ya --> L[Memilih add-on durasi]
    K -- Tidak --> M[Durasi standar]
    L --> N[Mengisi nama dan nomor WhatsApp]
    M --> N
    N --> O[Sistem mengecek dan mengunci kuota]
    O --> P{Kuota tersedia?}
    P -- Tidak --> Q[Pilih jadwal lain]
    Q --> J
    P -- Ya --> R[Booking dibuat dan QRIS dibuat]
    R --> S[Wisatawan membayar QRIS]
    S --> T{Callback Tripay: PAID?}
    T -- Belum --> U[Status menunggu pembayaran]
    U --> S
    T -- Ya --> V[Status booking terkonfirmasi]
    V --> W[Email tiket QR dikirim]
    W --> X[Wisatawan dapat menghubungi host melalui WhatsApp]
    X --> Y[Wisatawan datang ke lokasi]
    Y --> Z[Host menyelesaikan booking]
    Z --> AA[Wisatawan memberi rating dan ulasan]
    AA --> AB([Selesai])
```

## 2. Flow Operasional Platform

```mermaid
flowchart LR
    A[Host mendaftar dan diverifikasi] --> B[Host membuat pengalaman]
    B --> C[Host mengatur harga, benefit, foto, jadwal, dan kuota]
    C --> D[Pengalaman tampil di katalog]
    D --> E[Wisatawan melakukan booking]
    E --> F[Pembayaran QRIS]
    F --> G[Tripay mengirim callback]
    G --> H{Pembayaran berhasil?}
    H -- Tidak --> I[Booking tetap menunggu atau dibatalkan]
    H -- Ya --> J[Booking terkonfirmasi]
    J --> K[Host menerima informasi booking]
    K --> L[Pengalaman dilaksanakan]
    L --> M[Booking selesai]
    M --> N[Rating dan ulasan]
    M --> O[Admin menghitung pendapatan dan komisi]
    O --> P[Payout untuk host]
```

## 3. Flow Berdasarkan Peran

```mermaid
flowchart TB
    A[DESAMICRO]
    A --> B[Wisatawan]
    A --> C[Host Desa]
    A --> D[Admin]

    B --> B1[Mencari pengalaman]
    B --> B2[Melihat detail dan peta]
    B --> B3[Booking dan pembayaran]
    B --> B4[Menerima tiket QR]
    B --> B5[Memberi rating dan ulasan]

    C --> C1[Mengelola profil]
    C --> C2[Mengelola pengalaman]
    C --> C3[Mengelola foto maksimal 3]
    C --> C4[Mengelola benefit dan add-on]
    C --> C5[Mengelola jadwal dan kuota]
    C --> C6[Memproses booking]
    C --> C7[Melihat pendapatan]

    D --> D1[Memverifikasi host]
    D --> D2[Mengelola desa]
    D --> D3[Memantau transaksi]
    D --> D4[Menghitung komisi 10%]
    D --> D5[Mengatur payout]
    D --> D6[Melihat laporan]
```

## 4. Flow Status Booking

```mermaid
stateDiagram-v2
    [*] --> menunggu_konfirmasi: Booking dibuat
    menunggu_konfirmasi --> menunggu_pembayaran: QRIS dibuat
    menunggu_pembayaran --> terkonfirmasi: Tripay PAID
    menunggu_pembayaran --> dibatalkan: Pembayaran gagal/expired
    menunggu_konfirmasi --> ditolak: Host menolak
    terkonfirmasi --> selesai: Aktivitas selesai
    terkonfirmasi --> dibatalkan: Wisatawan membatalkan
    selesai --> [*]
    ditolak --> [*]
    dibatalkan --> [*]
```

## 5. Flow Model Bisnis

```mermaid
flowchart TD
    A[Host menawarkan pengalaman] --> B[Wisatawan memilih pengalaman]
    B --> C[Wisatawan melakukan booking]
    C --> D[Wisatawan membayar total transaksi]
    D --> E[DESAMICRO menerima pembayaran]
    E --> F[Komisi platform 10%]
    E --> G[Pendapatan host 90%]
    F --> H[Laporan dan operasional platform]
    G --> I[Payout kepada host]
```

