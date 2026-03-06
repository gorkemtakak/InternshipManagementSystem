import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogModule } from '@angular/cdk/dialog';
import { AlertComponent } from './alert.component';
import { TypeOfPipe } from '../type.of.pipe';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { AlertService } from './alert.service';

@NgModule({
  imports: [
    CommonModule,
    DialogModule,
    MatTooltipModule,
    MatButtonModule,
    TypeOfPipe,
  ],
  declarations: [AlertComponent],
  exports: [AlertComponent],
})
export class AlertServiceModule {}
