import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cpfFormat',
  standalone: false
})
export class CpfFormatPipe implements PipeTransform {

  transform(value: string | null | undefined): string {
    if (!value) {
      return 'Não informado';
    }

    const cleaned = value.replace(/\D/g, '');

    if (cleaned.length !== 11) {
      if (/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(value)) {
        return value;
      }
      return value;
    }

    return cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }

}
