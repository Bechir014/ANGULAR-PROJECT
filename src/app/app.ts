import { Component } from '@angular/core';
import { Footer } from './shared/footer/footer';
import { Header } from './shared/header/header';
import { Home } from './pages/home/home';

@Component({
  selector: 'app-root',
  imports: [Header, Home, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}

