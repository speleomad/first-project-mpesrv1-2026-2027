import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ContactService } from '../services/contact.service';

@Component({
  selector: 'app-edit-contact',
  templateUrl: './edit-contact.component.html',
  styleUrl: './edit-contact.component.css'
})
export class EditContactComponent {
   constructor(private router:Router,
                private contactService: ContactService
   ){}
  
   onSubmit(form:NgForm){
    this.contactService.addContact({
        id:-1,
        //name:form.value['name']
        name:form.value.name,
        email:form.value.email,
        website:form.value.website,
        projects:[form.value.projects],
        featured:false,
        image:'../../assets/images/default-avatar.jpg'     
    })
    this.router.navigateByUrl("/contacts");
    /* console.log( form.value);
    console.log(form.value.name); */
   }
   onContacts(){
    this.router.navigateByUrl("/contacts");
   }

   
}
