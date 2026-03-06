import { NgIterable } from '@angular/core';

export declare type MatSnackBarType = 'success' | 'danger' | 'warning' | 'info';

export interface MessageData {
  message: string | NgIterable<string>;
  title?: string;
  buttons?: Array<{ text: string; action: () => void }>;
  okButton?: boolean;
  closeButton?: boolean;
  info?: string;
}

export interface MatSnackBarData extends MessageData {
  message: string | NgIterable<string>;
  type: MatSnackBarType;
  duration?: number;
  title?: string;
  btnText?: string;
  info?: string;
}
export interface AlertDataModel extends MessageData {
  type: string;
}
