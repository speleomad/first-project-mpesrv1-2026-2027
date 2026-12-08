import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuth:boolean=false;
  authSubject: Subject<boolean>=new Subject<boolean>();
  constructor() { }

  isAuthenticated():boolean{
    return this.isAuth;
  }
  signin(){
    this.isAuth=true;
    this.authSubject.next(this.isAuth);
    console.log(this.isAuth);
  }
  signout(){
    this.isAuth=false;
    this.authSubject.next(this.isAuth);
     console.log(this.isAuth);
  }
}
