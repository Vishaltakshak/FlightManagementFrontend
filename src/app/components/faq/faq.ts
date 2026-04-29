import { Component } from '@angular/core';
import { AccordionModule } from 'primeng/accordion';
export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const FAQs: FAQ[] = [
  {
    id: "how-does-it-work",
    question: "How does Turbo work?",
    answer: "Turbo searches across multiple airlines and travel providers to show you the best flight options in one place. You can compare prices, timings, and routes instantly before booking."
  },
  {
    id: "cheapest-flight",
    question: "How can I find the cheapest flight?",
    answer: "Use our smart search to compare prices across airlines. You can also adjust dates, set price alerts, and explore flexible options to find the best deals."
  },
  {
    id: "where-to-book",
    question: "Where should I book a flight right now?",
    answer: "Turbo helps you discover trending destinations and the best current deals. You can explore popular routes or search based on your budget and travel preferences."
  },
  {
    id: "do-i-book-with-turbo",
    question: "Do I book my flight with Turbo?",
    answer: "Turbo redirects you to trusted airline or travel partner websites to complete your booking securely. We help you find the best option, but the booking happens with the provider."
  },
  {
    id: "after-booking",
    question: "What happens after I book a flight?",
    answer: "After booking, you will receive a confirmation from the airline or travel provider. You can manage your booking, check status, or make changes directly through them."
  },
  {
    id: "price-alert",
    question: "What is a Price Alert?",
    answer: "Price alerts notify you when the price of a flight changes. This helps you book at the right time and avoid overpaying."
  },
  {
    id: "flexible-ticket",
    question: "Can I book flexible flight tickets?",
    answer: "Yes, many airlines offer flexible tickets that allow date changes or cancellations. Turbo highlights these options during your search."
  },
  {
    id: "secure-payment",
    question: "Is my payment secure?",
    answer: "Yes, all bookings are handled by trusted partners with secure payment systems. Your transactions are encrypted and protected."
  },
  {
    id: "mobile-booking",
    question: "Can I book flights on mobile?",
    answer: "Absolutely. Turbo is fully optimized for mobile devices, allowing you to search and book flights anytime, anywhere."
  },
  {
    id: "customer-support",
    question: "Do you provide customer support?",
    answer: "Yes, support is provided by the airline or booking partner. We also guide you to the right support channels for quick assistance."
  }
];
@Component({
  selector: 'app-faq',
  standalone : true,
  imports: [AccordionModule],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  Faqs = FAQs;
}
