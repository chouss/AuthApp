import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./components/header/header.component";
import { AuthcontentComponent } from './components/authcontent/authcontent.component';
import { ContentComponent } from "./components/content/content.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, AuthcontentComponent, ContentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AuthApp';
}
