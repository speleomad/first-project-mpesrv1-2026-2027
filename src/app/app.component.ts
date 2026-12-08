import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'first project';
  isAuth!: boolean;
  constructor(private authService: AuthService) { }
  ngOnInit(): void {
   // this.isAuth=this.authService.isAuthenticated();
    this.authService.authSubject.subscribe({
      next: (isAuthenticated: boolean) => {
        this.isAuth = isAuthenticated;
      },
      error: (error: any) => {
        console.error('Error:', error);
      }
    }
    );
    //this.isAuth=true;
  }

}
