import { inject, Injectable, signal } from '@angular/core';
import { Conference } from '../models/conference';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ConfServices {
  http=inject(HttpClient);
  url='http://localhost:3000/conferences';
  

  getlist() {
    return this.http.get<Conference[]>(this.url);
  }

  getByiD(id: number) {
    return this.http.get<Conference>(this.url+"/"+id)
    
  }
   addConf(conf: Conference) {
    return this.http.post<Conference>(this.url, conf);
  }

  // Modifier une conférence
  updateConf(id: number, conf: Conference) {
    return this.http.put<Conference>(this.url + '/' + id, conf);
  }

  // Supprimer une conférence
  deleteConf(id: number) {
    return this.http.delete(this.url + '/' + id);
  }
}