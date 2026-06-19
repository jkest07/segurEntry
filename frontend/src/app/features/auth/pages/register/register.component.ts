import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})

export class RegisterComponent implements OnInit {

  // DATOS
  name = '';
  email = '';
  password = '';
  confirmPassword = '';

  // MOSTRAR CONTRASEÑAS

  showPassword = false;
  showConfirmPassword = false;
  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  // CARGAR TEMA

  ngOnInit(): void {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      document.body.classList.add('dark');
    }
  }

  // CAMBIAR TEMA

  toggleDarkMode() {
    document.body.classList.toggle('dark');
    localStorage.setItem(
      'theme',
      document.body.classList.contains('dark')
      ? 'dark'
      : 'light'
    );
  }

  // REGISTRO NORMAL

  register() {

    // VALIDAR NOMBRE

    if (!this.name.trim()) {
      alert('Ingrese su nombre.');
      return;
    }

    // VALIDAR EMAIL

    if (!this.email.trim()) {
      alert('Ingrese un correo electrónico.');
      return;
    }

    // VALIDAR PASSWORD

    if (!this.password) {
      alert('Ingrese una contraseña.');
      return;
    }

    // VALIDAR CONFIRMACION

    if (!this.confirmPassword) {
      alert('Confirme la contraseña.');
      return;
    }

    // COMPARAR PASSWORDS

    if (this.password !== this.confirmPassword) {
      alert('Las contraseñas no coinciden.');
      return;
    }

    // REGISTRAR

    this.auth.register(
      this.email,
      this.password
    )
    .then(() => {
      this.router.navigate(
        ['/home'],
        {
          replaceUrl: true
        }
      );
    })

    .catch(err => {
      alert(err.message);
    });
  }

  // REGISTRO CON GOOGLE
  registerWithGoogle() {
    this.auth.loginWithGoogle()
    .then(() => {
      this.router.navigate(
        ['/home'],
        {
          replaceUrl: true
        }
      );
    })

    .catch(err => {
      alert(err.message);
    });

  }

}