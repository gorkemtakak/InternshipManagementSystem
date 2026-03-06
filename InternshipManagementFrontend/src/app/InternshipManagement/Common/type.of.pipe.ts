import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'typeof' })
export class TypeOfPipe implements PipeTransform {
  transform(val: any) {
    if (Array.isArray(val) === true) return 'array';
    return typeof val;
  }
}
