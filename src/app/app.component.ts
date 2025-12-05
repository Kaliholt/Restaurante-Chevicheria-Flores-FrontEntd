import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavComponent } from './components/nav/nav.component';
import { FooterComponent } from './components/footer/footer.component';
// import { RouterModule } from '@angular/router';
declare var lucide: any;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavComponent,FooterComponent /*RouterModule*/],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  ngAfterViewInit() {
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }
  title = 'frontcevicheriav1';
}
