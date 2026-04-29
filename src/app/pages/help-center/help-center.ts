import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NavbarAfterLogin } from '../../components/navbar-after-login/navbar-after-login';
import { FooterComponent } from '../../components/footer/footer';
import { Faq } from '../../components/faq/faq';

@Component({
  selector: 'app-help-center',
  standalone: true,
  imports: [CommonModule, NavbarAfterLogin, FooterComponent, Faq],
  templateUrl: './help-center.html',
  styleUrl: './help-center.css',
})
export class HelpCenter {}
