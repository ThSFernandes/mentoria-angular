import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateFormat',
  standalone: false
})
export class DateFormatPipe implements PipeTransform {

  transform(value: string | null | undefined): string {
    if (!value) {
      return 'Não informado';
    }

    if (/^\d{2}\/\d{2}\/\d{4}$/.test(value)) {
      return value;
    }

    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const partes = value.split('-');
      return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }

    const cleaned = value.replace(/\D/g, '');

    if (cleaned.length === 8) {
      const dia = cleaned.substring(0, 2);
      const mes = cleaned.substring(2, 4);
      const ano = cleaned.substring(4, 8);
      return `${dia}/${mes}/${ano}`;
    }

    return value;
  }

}
