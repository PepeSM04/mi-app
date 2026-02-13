import { Component } from '@angular/core';

// Import components
import { Header } from './components/header/header';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Projects } from './components/projects/projects';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';


@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',

  // Register components
  imports: [
    Header,
    Home,
    About,
    Skills,
    Projects,
    Contact,
    Footer
  ]
})
export class AppComponent {
  title = 'portfolio';
}
