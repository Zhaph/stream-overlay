import { Component, OnInit } from '@angular/core';
import { AuthService } from "../../../core/auth.service";

@Component({
  standalone: false,
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  constructor(public auth:AuthService ) { }

  ngOnInit() {
  }

}
