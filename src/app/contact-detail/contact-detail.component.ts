import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Contact } from '../shared/contact';
import { ContactService } from '../services/contact.service';

@Component({
  selector: 'app-contact-detail',
  templateUrl: './contact-detail.component.html',
  styleUrl: './contact-detail.component.css'
})
export class ContactDetailComponent implements OnInit {
  idContact:any;
  contact:Contact|undefined;

  constructor(private router:Router,
              private route: ActivatedRoute,
              private contactService: ContactService
  ){}
  ngOnInit(): void {
     //snapshot method  
       this.idContact=this.route.snapshot.params['id'];
      //observable method
      /*this.route.paramMap.subscribe(result=>{this.idContact=result.get('id')});*/
       this.contact=this.contactService.getContactbyId(this.idContact);

  }
  onContacts(){
    this.router.navigateByUrl("/contacts");
  }

}
