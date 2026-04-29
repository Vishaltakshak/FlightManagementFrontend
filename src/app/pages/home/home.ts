import { Component } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import Hero  from '../../components/hero/hero';
import { BentoGrid } from '../../components/bento-grid/bento-grid';
import { Faq } from '../../components/faq/faq';
import { FooterComponent } from '../../components/footer/footer';
@Component({
  selector: 'app-home',
  imports: [Navbar, Hero, BentoGrid, Faq, FooterComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
