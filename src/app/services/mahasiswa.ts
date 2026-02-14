import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MahasiswaService {

  private dataMahasiswa: any[] = [];
  private lastId = 0;

  constructor() {
    const data = localStorage.getItem('dataMahasiswa');
    const lastId = localStorage.getItem('lastId');

    this.dataMahasiswa = data ? JSON.parse(data) : [];
    this.lastId = lastId ? Number(lastId) : 0;
  }

  // 📥 Ambil semua data
  ambil() {
    return this.dataMahasiswa;
  }

  // ➕ Tambah data mahasiswa
  tambah(data: any) {
    this.lastId++;
    data.id = this.lastId;

    this.dataMahasiswa.push(data);
    this.simpan();
  }

  // ❌ Hapus data mahasiswa
  hapus(id: number) {
    this.dataMahasiswa = this.dataMahasiswa.filter(
      mhs => mhs.id !== id
    );
    this.simpan();
  }

  // 💾 Simpan ke localStorage
  private simpan() {
    localStorage.setItem(
      'dataMahasiswa',
      JSON.stringify(this.dataMahasiswa)
    );
    localStorage.setItem(
      'lastId',
      this.lastId.toString()
    );
  }
}
