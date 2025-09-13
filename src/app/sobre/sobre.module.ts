import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { SobrePageRoutingModule } from './sobre-routing.module';

import { SobrePage } from './sobre.page'; // Importa a página

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SobrePageRoutingModule,
    SobrePage // A página standalone é importada aqui, como o erro pediu
  ],
  // A declaração foi removida, consertando o erro
})
export class SobrePageModule {}