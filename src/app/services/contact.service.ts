import { Inject, Injectable } from '@angular/core';
import { Contact } from '../shared/contact';
import { CONTACTS } from '../shared/contacts';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
/* export class ContactService {
  contacts:Contact[]=CONTACTS
  constructor() { }

  getAllContact():Contact[]{
    return this.contacts;
  }
  getContactbyId(id:number):Contact|undefined{
    return this.contacts.find(contact=>contact.id==id);
  }
  deleteContactById(id:number){
    let index=this.contacts.findIndex(contact=>contact.id==id)
    this.contacts.splice(index,1)
  }
  addContact(contact:Contact){
    contact.id=this.contacts[this.contacts.length-1].id+1;
    this.contacts.push(contact)
  }
}*/
export class ContactService {
  contacts: Contact[] = CONTACTS;
  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };
  constructor(private httpClient: HttpClient,
    @Inject('BaseURL') private baseURL: string) { }


  getAllContact(): Observable<Contact[]> {
    return this.httpClient.get<Contact[]>(this.baseURL + "contacts");
  }

  getContactById(id: number): Observable<Contact | undefined> {
    return this.httpClient.get<Contact | undefined>(this.baseURL + "contacts/" + id);
  }


  deleteContactById(id: number): Observable<void> {
    return this.httpClient.delete<void>(this.baseURL + "contacts/" + id)
  }

  addContact(contact: Contact): Observable<Contact> {
       return this.httpClient.post<Contact>(this.baseURL + "contacts", contact, this.httpOptions);
  }
  updateContact(contact: Contact):Observable<Contact>{
    return this.httpClient.put<Contact>(this.baseURL+"contacts/"+contact.id,contact,this.httpOptions)
  }
}
