import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
} from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.page.html',
  styleUrls: ['./detail.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonButtons,
    IonBackButton,
  ],
})
export class DetailPage implements OnInit {

  idMahasiswa: string | null = null; //
  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Menangkap parameter 'id' dari URL
    this.idMahasiswa = this.route.snapshot.paramMap.get('id');
  }

}
