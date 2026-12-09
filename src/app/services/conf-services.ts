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

  /*getByiD(id: number) {
    return this.confList().find(conf => conf.id == id);
  }*/
}