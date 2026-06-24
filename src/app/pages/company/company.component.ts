import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-company',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './company.component.html',
})
export class CompanyComponent {}
