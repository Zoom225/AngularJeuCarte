import { Component } from '@angular/core';

@Component({
  selector: 'app-playing-card',
  imports: [],
  templateUrl: './playing-card.html',
  styleUrl: './playing-card.scss',
})
export class PlayingCard {
name:string= "My Monster";
hp: number=40;
  figureCaption: string = 'N°001 Monster';
  attackName:string ="Geo Impact";
  attackStrength:number =60;
  attackDescription:string="C'est une long description ...."

}
