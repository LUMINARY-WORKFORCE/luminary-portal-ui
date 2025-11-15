import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoginRequest } from '../../../core/models/auth.model';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
credentials: LoginRequest = { email: '', password: '' };
error = '';

constructor(private readonly authService: AuthService, private readonly router: Router) {}

onLogin() {
    this.authService.login(this.credentials).subscribe({
      next: (res) => {
        localStorage.setItem('jwtToken', res.token);
        localStorage.setItem('userRole', res.role);
        this.router.navigate(['/jobs']);
      },
      error: () => (this.error = 'Invalid email or password')
    });
  }

}
