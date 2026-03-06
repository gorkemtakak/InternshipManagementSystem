import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  ViewChild,
} from '@angular/core';
import { AlertDataModel } from '../alert-service/alert.model';

@Component({
  selector: 'alert',
  templateUrl: './alert.component.html',
  styles: [
    `
      :host {
        padding: 36px;
        display: block;
        min-width: 240px;
      }
    `,
  ],
  standalone: false,
})
export class AlertComponent implements AfterViewInit {
  constructor(
    public dialogRef: DialogRef,
    @Inject(DIALOG_DATA)
    public data: AlertDataModel
  ) {}

  @ViewChild('buttonField') buttonField: ElementRef | undefined;

  ngAfterViewInit(): void {
    if (this.data.title === 'error') this.buttonField?.nativeElement.focus();
  }

  onButtonClick(action: () => void) {
    action();
    this.dialogRef.close();
  }
}
