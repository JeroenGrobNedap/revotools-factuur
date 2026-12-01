import { Component, output } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  readonly login = output<void>();

  protected username = '';
  protected password = '';

  protected onLogin(): void {
    if (this.username === 'martijn' && this.password === 'Schaapje123!') {
      this.login.emit();
    } else {
      alert('Foute gegevens');
    }
  }
}
