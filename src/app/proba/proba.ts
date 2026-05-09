import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Base } from '../base';

@Component({
  selector: 'app-proba',
  imports: [JsonPipe, FormsModule],
  templateUrl: './proba.html',
  styleUrl: './proba.css',
})
export class Proba {

  base = inject(Base)
  chefs:any

  szamlalo=0
  ujNev="Gizike"

  tomb=[
    {id:1, nev:"Attila"},
    {id:2, nev:"Géza"},
    {id:3, nev:"Edina"},

  ]

  constructor(){
    this.base.getChefs().subscribe(

      (parameter:any)=>this.chefs=parameter

    )
  }

  nevHozzaad(){
    if (!this.ujNev) return;
    const maxId=this.tomb[this.tomb.length-1].id+1
    this.tomb.push({id:maxId, nev:this.ujNev})
    this.ujNev=""
  }

  novel(){
    this.szamlalo++    
  }
}
