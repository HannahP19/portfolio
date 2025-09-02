import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import 'bootstrap/dist/css/bootstrap.min.css';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  protected readonly title =  signal ('PORTFOLIO1');
}