import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class AlertsService {

  loginSuccess() {
    Swal.fire({
      title: '¡Bienvenido a Orbit!',
      text: 'Conectando con el universo...',
      imageUrl: 'logo.png',
      imageWidth: 80,
      imageHeight: 80,
      imageAlt: 'Orbit Logo',
      timer: 2000,
      timerProgressBar: true, 
      showConfirmButton: false,
      draggable: true,
      customClass: {
        popup: 'swal-orbit-neon'
      }
    });
  }

  loginFail() {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Credenciales incorrectas, revisá el correo o la contraseña.',
      iconColor: 'var(--color-danger)',
      confirmButtonColor: 'var(--color-primary)',
      customClass: {
        popup: 'swal-orbit-neon'
      }
    });
  }

  confirmarEliminar(): Promise<boolean> {
  return Swal.fire({
    title: '¿Estás seguro?',
    text: "Esta acción no se puede deshacer.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: 'var(--color-danger)',
    cancelButtonColor: 'var(--color-secondary)',
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar',
    customClass: {
      popup: 'swal-orbit-neon'
    }
  }).then((result) => result.isConfirmed);
}


  registerSuccess() {
    Swal.fire({
      title: '¡Registro Exitoso!',
      text: 'Ya sos parte de la comunidad de Orbit.',
      imageUrl: 'logo.png', 
      imageWidth: 80,
      imageHeight: 80,
      imageAlt: 'Orbit Logo',
      confirmButtonText: 'Genial',
      confirmButtonColor: 'var(--color-secondary)',  
      draggable: true,
      customClass: {
        popup: 'swal-orbit-neon'
      }
    });
  }

  registerEmailYaExiste() {
    Swal.fire({
      icon: 'warning', 
      iconHtml: '⚠️',
      title: 'El correo ya existe',
      text: 'El email ingresado ya está registrado en nuestra comunidad.',
      confirmButtonColor: 'var(--color-primary)',
      customClass: {
        popup: 'swal-orbit-neon'
      }
    });
  }

  registerUsernameYaExiste() {
    Swal.fire({
      icon: 'warning',
      title: 'Nombre de usuario ocupado',
      text: 'El username elegido ya está en uso. ¡Probá con otro combinación!',
      confirmButtonColor: 'var(--color-primary)',
      customClass: {
        popup: 'swal-orbit-neon'
      }
    });
  }

  registerFail() {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Hubo un error en el servidor. ¡Intentá de nuevo más tarde!',
      iconColor: 'var(--color-danger)',
      confirmButtonColor: 'var(--color-primary)',
      customClass: {
        popup: 'swal-orbit-neon'
      }
    });
  }


  sesionPorVencer(): Promise<boolean> {
  return Swal.fire({
    title: '¿Seguís ahí?',
    text: 'Tu sesión vence en 5 minutos. ¿Querés extenderla?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: 'var(--color-primary)',
    cancelButtonColor: 'var(--color-danger)',
    confirmButtonText: 'Extender sesión',
    cancelButtonText: 'Cerrar sesión',
    customClass: {
      popup: 'swal-orbit-neon'
    }
  }).then((result) => result.isConfirmed);
}

sesionExpirada() {
  Swal.fire({
    icon: 'error',
    title: 'Sesión expirada',
    text: 'Tu sesión ha vencido. Iniciá sesión nuevamente.',
    iconColor: 'var(--color-danger)',
    confirmButtonColor: 'var(--color-primary)',
    timer: 3000,
    timerProgressBar: true,
    showConfirmButton: false,
    customClass: {
      popup: 'swal-orbit-neon'
    }
  });
}


confirmarAccion(activar: boolean): Promise<boolean> {
  return Swal.fire({
    title: activar ? '¿Habilitar usuario?' : '¿Deshabilitar usuario?',
    text: activar
      ? 'El usuario podrá volver a acceder a la aplicación.'
      : 'El usuario no podrá acceder a la aplicación hasta ser habilitado nuevamente.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: activar ? 'var(--color-secondary)' : 'var(--color-danger)',
    cancelButtonColor: 'var(--color-secondary)',
    confirmButtonText: activar ? 'Sí, habilitar' : 'Sí, deshabilitar',
    cancelButtonText: 'Cancelar',
    customClass: {
      popup: 'swal-orbit-neon'
    }
  }).then((result) => result.isConfirmed);
}


usuarioCreadoExito() {
  Swal.fire({
    icon: 'success',
    title: 'Usuario creado',
    text: 'El usuario fue registrado con éxito.',
    confirmButtonColor: 'var(--color-secondary)',
    customClass: {
      popup: 'swal-orbit-neon'
    }
  });
}

errorGenerico(mensaje: string) {
  Swal.fire({
    icon: 'error',
    title: 'Error',
    text: mensaje,
    confirmButtonColor: 'var(--color-primary)',
    customClass: {
      popup: 'swal-orbit-neon'
    }
  });
}


cuentaDeshabilitada() {
  Swal.fire({
    icon: 'error',
    title: 'Cuenta deshabilitada',
    text: 'Tu cuenta ha sido deshabilitada. Contactá a un administrador.',
    iconColor: 'var(--color-danger)',
    confirmButtonColor: 'var(--color-primary)',
    customClass: {
      popup: 'swal-orbit-neon'
    }
  });
}

}