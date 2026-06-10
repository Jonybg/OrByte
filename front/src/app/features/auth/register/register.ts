import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

form = new FormGroup({
  nombre: new FormControl("",[Validators.required,Validators.minLength(2),Validators.maxLength(10)]),
  apellido : new FormControl("",[Validators.required,Validators.minLength(2),Validators.maxLength(10)]),
  correo: new FormControl("",[Validators.required,Validators.email]),
  nombreUsuario : new FormControl("",[Validators.required, Validators.minLength(3),Validators.maxLength(15), Validators.pattern(/^[a-zA-Z0-9]+$/)]),
  contraseña: new FormControl("",[Validators.required,Validators.pattern(/^(?=.*[A-Z])(?=.*\d).{8,}$/)]),
  repetirContraseña: new FormControl("",Validators.required),
  fechaNamiciento : new FormControl("",Validators.required),
  descripcion: new FormControl('', [ Validators.required, Validators.minLength(10),Validators.maxLength(200)]),
  imagen: new FormControl(null,Validators.required)

})


verDatos(){
  console.log(this.form.value)
}


}
