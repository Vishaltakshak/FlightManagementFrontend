import { Component } from '@angular/core';
import { AppRoutingModule } from "../../app.routes";
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { environment } from '../../../environment';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../components/navbar/navbar';
import { FooterComponent } from '../../components/footer/footer';
import { Auth } from '../../services/auth';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule, Navbar, FooterComponent],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
   LoginFrom : FormGroup;
   constructor(private fb: FormBuilder, private http: HttpClient, private router : Router, private authService : Auth, private toastr: ToastrService ){
    this.LoginFrom = this.fb.group(
      {
        email:['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]]
      }
    )
   }
   onSubmit(){
    if(this.LoginFrom.valid){
      const formData = this.LoginFrom.value;
      const payload ={
        email : formData.email,
        password : formData.password
      }
        this.authService.login(payload).subscribe({
          next: (res: any) => {
            this.authService.storeAuthData(res.data);
            this.toastr.success("Login Successful")
            this.router.navigate(['/homeafterlogin'])

          },
          error: (err) => {
            this.toastr.error("Login Failed",)
          
          }
        });
    }
   }

}
