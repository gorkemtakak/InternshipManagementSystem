import { Dialog } from '@angular/cdk/dialog';
import { Injectable } from '@angular/core';
import { AlertComponent } from './alert.component';
import { MatSnackBarData, MatSnackBarType } from './alert.model';

@Injectable({ providedIn: 'root' })
export class AlertService {
  constructor(private dialog: Dialog) {}

  async open(config: MatSnackBarData) {
    const defaultCloseButtonConfig = {
      closeButton: true,
      okButton: true,
    };
    const defaultConfig = { ...defaultCloseButtonConfig, ...config };

    const translatedTitle = config.title
      ? config.title
      : await this.getTranslatedTitle(config.type);
    {
      this.openDialog({ ...defaultConfig, title: translatedTitle });
    }
  }

  async getTranslatedTitle(type: MatSnackBarType): Promise<string> {
    switch (type) {
      case 'success':
        return 'success';
      case 'danger':
        return 'danger';
      case 'warning':
        return 'warning';
      case 'info':
        return 'info';
      default:
        return '';
    }
  }

  openDialog(config: MatSnackBarData) {
    this.dialog.open(AlertComponent, {
      autoFocus: false,
      data: {
        message: config.message,
        type: config.type === 'danger' ? 'error' : config.type,
        title: config.title,
        buttons: config.buttons,
        okButton: config.okButton,
        closeButton: config.closeButton,
        info: config.info,
      },
    });
  }
}
