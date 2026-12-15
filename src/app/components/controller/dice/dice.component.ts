import { Component, OnInit, Input } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-dice',
  templateUrl: './dice.component.html',
  styleUrls: ['./dice.component.css']
})
export class DiceComponent implements OnInit {
  @Input() dice: string[];

  
  constructor() { }

  ngOnInit() {
  }



}
