import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeadBar } from './head-bar/head-bar';
import { environment } from '../environments/environment';

@Component({
  imports: [NgIf, RouterOutlet, HeadBar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  demo = environment.demo;
}
