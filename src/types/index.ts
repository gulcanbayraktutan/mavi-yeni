// src/types/index.ts

// 1. ÜRÜN INTERFACE
export interface Product {
  id?: string;          // Firestore'dan otomatik gelen ID
  name: string;         // Ürün adı
  price: number;        // Fiyat
  description: string;  // Açıklama
  image: string;        // Resim URL
  category: string;     // Kategori
  stock: number;        // Stok adedi
}

// 2. KULLANICI INTERFACE
export interface User {
  id?: string;          // Firestore ID
  name: string;         // Ad Soyad
  email: string;        // E-posta
  phone?: string;       // Telefon (opsiyonel)
  address?: string;     // Adres (opsiyonel)
}

// 3. SİPARİŞ INTERFACE
export interface Order {
  id?: string;          // Firestore ID
  userId: string;       // Kullanıcı ID
  items: Array<{        // Sipariş ürünleri
    productId: string;
    quantity: number;
    price: number;
  }>;
  total: number;        // Toplam tutar
  status: 'pending' | 'processing' | 'shipped' | 'delivered'; // Durum
  createdAt: Date;      // Oluşturulma tarihi
}

// 4. KATEGORİ INTERFACE
export interface Category {
  id?: string;          // Firestore ID
  name: string;         // Kategori adı
  description: string;  // Kategori açıklaması
  image?: string;       // Kategori resmi (opsiyonel)
}