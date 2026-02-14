import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonFab,
  IonFabButton,
  IonIcon,
  IonButton,
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

import { MahasiswaService } from '../services/mahasiswa';

// ✅ WAJIB TAMBAH
import { addIcons } from 'ionicons';
import { trash, add } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonFab,
    IonFabButton,
    IonIcon,
    IonButton,
    CommonModule,
    RouterLink,
  ],
})
export class HomePage implements OnInit {

  dataTeman: any[] = [];

  constructor(private mhsService: MahasiswaService) {
    // ✅ REGISTER ICON DI SINI
    addIcons({ trash, add });
  }

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.dataTeman = this.mhsService.ambil();
  }

  hapus(id: number, event: Event) {
    event.stopPropagation();
    this.mhsService.hapus(id);
    this.loadData();
  }
}
