import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Base {
  http = inject(HttpClient)
  url="https://chat-4b282-default-rtdb.europe-west1.firebasedatabase.app/chefs.json"
  
  getChefs(){
    return this.http.get(this.url)
  }

}
