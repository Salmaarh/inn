import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/services/auth.service';
import { TokenstorageService } from '../services/services/tokenstorage.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css',
  host: { ngSkipHydration: '' } // This is the correct way to apply ngSkipHydration

})
export class AuthComponent {

  isLoggedIn = false;
  isLoginFailed = false;
  errorMessage = '';
  userLoggedIn = '';

  form = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
  });
  constructor(
    private authService: AuthService,
    private tokenStorage: TokenstorageService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  get f() {
    return this.form.controls;
  }
  submit() {
    if (this.form.status === 'VALID') {
      this.authService
        .login(
          (this.form.get('username') as FormControl).value,
          (this.form.get('password') as FormControl).value
        )
        .subscribe({
          next: (data) => {
            this.tokenStorage.saveToken(data);
            console.log('Token saved:', data.token); // Log the token to verify

            this.isLoginFailed = false;
            this.isLoggedIn = true;
            this.userLoggedIn = <string>this.tokenStorage.getUsername();
                        this.router.navigate(['/dashboard']);

            // Redirect to 'espacestagiare' route after successful login
           console.log('User logged in:', this.userLoggedIn); // Log the username to verify
          },
          error: (err) => {
            this.errorMessage = err.error.message;
            this.isLoginFailed = true;
          },
        });
    }
  }
}
