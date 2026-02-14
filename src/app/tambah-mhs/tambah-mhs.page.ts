import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonItem,
  IonInput,
  IonButton,
  IonText,
  IonSelect,
  IonSelectOption,
} from '@ionic/angular/standalone';

import { MahasiswaService } from '../services/mahasiswa';

@Component({
  selector: 'app-tambah-mhs',
  templateUrl: './tambah-mhs.page.html',
  styleUrls: ['./tambah-mhs.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonItem,
    IonInput,
    IonButton,
    IonText,
    IonSelect,
    IonSelectOption,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
  ],
})
export class TambahMhsPage implements OnInit {

  formMahasiswa!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private mhsService: MahasiswaService,
    private router: Router
  ) {}

  ngOnInit() {
    this.formMahasiswa = this.fb.group({
      nama: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.pattern('^[a-zA-Z ]+$') // ❌ tidak boleh angka
        ]
      ],
      nim: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]+$') // ✅ hanya angka
        ]
      ],
      prodi: ['', Validators.required],
    });
  }

  simpan() {
    if (this.formMahasiswa.invalid) {
      return;
    }

    this.mhsService.tambah({
      id: Date.now(),
      nama: this.formMahasiswa.value.nama,
      prodi: this.formMahasiswa.value.prodi,
    });

    this.router.navigate(['/home']);
  }
}
