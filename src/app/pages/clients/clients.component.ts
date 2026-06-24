import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './clients.component.html',
})
export class ClientsComponent {}
