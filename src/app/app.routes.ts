import { RouterModule, Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NgModel, ReactiveFormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { Homeafterlogin } from './pages/homeafterlogin/homeafterlogin';
import { Flights } from './pages/flights/flights';
import { SeatBooking } from './pages/seat-booking/seat-booking';
import { Ticket } from './pages/ticket/ticket';
import { Profile } from './pages/profile/profile';
import { Bookings } from './pages/bookings/bookings';
import { HelpCenter } from './pages/help-center/help-center';

export const routes: Routes = [
      { path: '', component: Home },
      {path: "register", component: Register },
      {path: "login", component: Login },
      {path: "homeafterlogin", component: Homeafterlogin},
      {path: "flights" , component: Flights},
      {path: "seats" , component: SeatBooking},
      {path: "ticket" , component: Ticket},
      {path: "profile" , component: Profile},
      {path: "show-my-ticket" , component: Bookings},
      {path: "help-center" , component: HelpCenter}
];
@NgModule(
    {
        imports : [RouterModule.forRoot(routes, {
            scrollPositionRestoration : 'top',
        })],
        exports : [RouterModule]
    }
)
export class AppRoutingModule{};
