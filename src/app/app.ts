import { Component } from '@angular/core';
import {PlayingCard} from '../../public/img/compenents/playing-card/playing-card';


@Component({
  selector: 'app-root',
 standalone:true,
  imports:[PlayingCard],
  templateUrl:'./app.html' //pour pouvoir affiché
})
export class App {

}
