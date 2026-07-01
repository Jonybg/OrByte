import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'roleLabel',
  standalone: true
})
export class RoleLabelPipe implements PipeTransform {

  transform(value: string): string {
    if (!value) return '';

    switch (value.toLowerCase()) {
      case 'admin':
      case 'administrador':
        return 'Administrador';

      case 'user':
      case 'usuario':
        return 'Usuario';

      case 'moderator':
      case 'mod':
        return 'Moderador';

      default:
        return value;
    }
  }
}