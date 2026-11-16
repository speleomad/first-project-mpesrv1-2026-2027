import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuth:boolean=false;
  constructor() { }
  isAuthenticated():boolean{
    return this.isAuth;
  }
  signin(){
    this.isAuth=true;
    console.log(this.isAuth);
  }
  signout(){
    this.isAuth=false;
     console.log(this.isAuth);
  }
}
