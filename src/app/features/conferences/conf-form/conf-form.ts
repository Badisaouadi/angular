
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-conf-form',
  imports: [ReactiveFormsModule],
  templateUrl: './conf-form.html',
  styleUrl: './conf-form.css',
})
export class ConfForm {

  confform: FormGroup;

  constructor() {
    this.confform = new FormGroup({

      titre: new FormControl('', [
        Validators.required
      ]),

      description: new FormControl('', [
        Validators.required
      ]),

      date: new FormControl('', [
        Validators.required
      ]),

      lieu: new FormControl('', [
        Validators.required
      ]),

      prix: new FormControl(0, [
        Validators.required,
        Validators.min(0)
      ]),

      imageUrl: new FormControl('', [
        Validators.required
      ]),

      nbPlaces: new FormControl(0, [
        Validators.required,
        Validators.min(1)
      ]),

      category: new FormControl('', [
        Validators.required
      ]),

      nbLikes: new FormControl(0)
    });
  }
  export class ConfForm {

  confService = inject(ConfServices);

  confform: FormGroup;

  constructor() {
    this.confform = new FormGroup({

      titre: new FormControl('', [
        Validators.required
      ]),

      description: new FormControl('', [
        Validators.required
      ]),

      date: new FormControl('', [
        Validators.required
      ]),

      lieu: new FormControl('', [
        Validators.required
      ]),

      prix: new FormControl(0, [
        Validators.required,
        Validators.min(0)
      ]),

      imageUrl: new FormControl('', [
        Validators.required
      ]),

      nbPlaces: new FormControl(0, [
        Validators.required,
        Validators.min(1)
      ]),

      category: new FormControl('', [
        Validators.required
      ]),

      nbLikes: new FormControl(0)
    });
  }
  router link fel a fel html.
  // Récupérer les données du formulaire
  
}
