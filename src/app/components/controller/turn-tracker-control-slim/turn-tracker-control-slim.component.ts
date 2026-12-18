import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { Options, Player } from '../../../models/Stream';

@Component({
  standalone: false,
  selector: 'app-turn-tracker-control-slim',
  templateUrl: './turn-tracker-control-slim.component.html',
  styleUrls: ['./turn-tracker-control-slim.component.css']
})
export class TurnTrackerControlSlimComponent implements OnInit {
@Input() options:Options;
@Input() players:Player[] = [];
@Output() updatedOptions = new EventEmitter<Options>();
@Output() updatedPlayers = new EventEmitter<Player[]>();

  constructor() { }

  ngOnInit() {
    console.log(this.options)
  }

  incrementTurnNumber(){
    if(this.options.turnNumber<this.options.turnNumberMax){
      this.options.turnNumber++;
      this.recoverRecurringCharges();
      this.updateParent();
    }
  }

  decrementTurnNumber(){
    if(this.options.turnNumber>0){
      this.options.turnNumber--;
      this.updateParent();
    }
  }

  recoverRecurringCharges(){
    for (const player of this.players) {
      for (const ship of player.ships || []) {
        if (ship.forceRecurring) {
          const amount = ship.forceRecurringAmount != null ? ship.forceRecurringAmount : 1;
          const max = ship.forceMax != null ? ship.forceMax : ship.force;
          ship.force = Math.min(max || 0, (ship.force || 0) + amount);
          ship.forceAvailable = ship.force;
        }

        if (ship.chargeRecurring) {
          const amount = ship.chargeRecurringAmount != null ? ship.chargeRecurringAmount : 1;
          const max = ship.chargeMax != null ? ship.chargeMax : ship.charge;
          ship.charge = Math.min(max || 0, (ship.charge || 0) + amount);
          ship.chargeAvailable = ship.charge;
        }

        for (const upgrade of ship.upgrades || []) {
          if (upgrade.chargeRecurring) {
            const amount = upgrade.chargeRecurringAmount != null ? upgrade.chargeRecurringAmount : 1;
            const max = upgrade.maxCharges != null ? upgrade.maxCharges : upgrade.charges;
            upgrade.charges = Math.min(max || 0, (upgrade.charges || 0) + amount);
          }
        }
      }
    }
    this.updatedPlayers.emit(this.players);
  }

  updateParent(){
    this.updatedOptions.emit(this.options);
  }
}
