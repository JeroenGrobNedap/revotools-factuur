import { Component, OnInit } from '@angular/core';
import { Factuur } from './factuur/factuur';
import { Login } from './login/login';

@Component({
  imports: [Login, Factuur],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected screen = 'HelloWorld';

  ngOnInit(): void {
    if (localStorage['screen']) {
      this.screen = localStorage['screen'];
    }
  }

  protected login(): void {
    this.screen = 'generator';
    localStorage['screen'] = this.screen;
  }

  protected cancel(): void {
    localStorage['screen'] = 'HelloWorld';
  }
}
