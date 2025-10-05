import { UserService } from './../services/user.service';
import { AuthenticationService } from './../services/authentication.service';
import { BoardService } from './../services/board.service';
import { Component, OnDestroy, OnInit, Input } from '@angular/core';
import { interval } from 'rxjs';

@Component({
  selector: 'app-timer',
  templateUrl: './timer.component.html',
  styleUrls: ['./timer.component.css'],
})
export class TimerComponent implements OnInit, OnDestroy {
  constructor(
    private _BoardService: BoardService,
    private authenticationService: AuthenticationService
  ) {}
  ngOnDestroy(): void {
    clearInterval(this.startTimer);
    clearInterval(this.ServiceInterval);
    this._BoardService.setMinSec(this.id, '00', '00').subscribe();
    this._BoardService.setTimerRunning(this.id, false).subscribe();
    //Sets Time in Database back to 00:00 and stops it
  }

  ngOnInit(): void {
    this.needsToPlay = false;

    this._BoardService.setMinSec(this.id, '00', '00').subscribe();
    this.ServiceInterval = setInterval(() => {
      this._BoardService.getOneBoard(this.id).subscribe((res) => {
        this.isTimerRunning = res.isTimerRunning;
        if (this.isTimerRunning == true) {
          this.UserTimer(res.minute, res.second);
        }
        if (this.isTimerRunning == false) {
          clearInterval(this.userInterval);
          this.userminshow = res.minute;
          this.usersecshow = res.second;
        }
      });
    }, 5000);
  }

  isLoggedIn(): boolean {
    if (!this.authenticationService.isAuthenticated()) {
      return false;
    } else {
      return true;
    }
  }

  //übergibt die ID des Boards
  @Input()
  get boardID(): number {
    return this.id;
  }
  set boardID(boardID: number) {
    this.id = boardID;
  }
  private id = 0;

  //variables
  sec: number = 0;
  min: number = 0;
  //Values from Database
  minshow: string = '00';
  secshow: string = '00';

  usermin: number = 0;
  usersec: number = 0;
  userminshow: string = '00';
  usersecshow: string = '00';

  isShown: boolean = false;
  needsToPlay: boolean = false;

  isTimerRunning: boolean = false;

  startTimer = setInterval(() => {}, 1000);
  ServiceInterval = setInterval(() => {}, 1000);
  userInterval = setInterval(() => {}, 1000);

  //Timer
  Timer(m: string, s: string) {
    clearInterval(this.startTimer);
    //looks for null values and cuts decimal numbers
    if (m == '') {
      this.min = 0;
      this.minshow = '00';
    } else {
      this.min = Math.trunc(parseInt(m));
    }
    if (s == '') {
      this.sec = 0;
      this.secshow = '00';
    } else {
      this.sec = Math.trunc(parseInt(s));
    }

    //If the seconds value is higher than 59 it will be converted to minutes:seconds
    if (this.sec > 59) {
      this.min = this.min + Math.trunc(this.sec / 60);
      this.sec = this.sec % 60;
    }
    this._BoardService.setTimerRunning(this.id, true).subscribe();
    //Timer Logic for Admin
    this.startTimer = setInterval(() => {
      if (this.sec > 0) {
        this._BoardService
          .setMinSec(this.id, this.leadZero(this.min), this.leadZero(this.sec))
          .subscribe();
        this.minshow = this.leadZero(this.min);
        this.secshow = this.leadZero(this.sec);
        this.sec--;
      } else if (this.min > 0 && this.sec == 0) {
        this._BoardService
          .setMinSec(this.id, this.leadZero(this.min), this.leadZero(this.sec))
          .subscribe();
        this.minshow = this.leadZero(this.min);
        this.secshow = this.leadZero(this.sec);
        this.min--;
        this.sec = 59;
      } else if (this.min == 0 && this.sec == 0) {
        this._BoardService
          .setMinSec(this.id, this.leadZero(this.min), this.leadZero(this.sec))
          .subscribe();
        this._BoardService.setTimerRunning(this.id, false).subscribe();
        this.minshow = this.leadZero(this.min);
        this.secshow = this.leadZero(this.sec);
        clearInterval(this.startTimer);
      }
    }, 1000);
  }

  //Timer Logic for User
  UserTimer(m: string, s: string) {
    clearInterval(this.userInterval);
    this.usermin = parseInt(m);
    this.usersec = parseInt(s);
    this.userInterval = setInterval(() => {
      if (this.usersec > 0) {
        this.userminshow = this.leadZero(this.usermin);
        this.usersecshow = this.leadZero(this.usersec);
        this.usersec--;
      } else if (this.usermin > 0 && this.usersec == 0) {
        this.userminshow = this.leadZero(this.usermin);
        this.usersecshow = this.leadZero(this.usersec);
        this.usermin--;
        this.usersec = 59;
      } else if (this.usermin == 0 && this.usersec == 0) {
        this.userminshow = this.leadZero(this.usermin);
        this.usersecshow = this.leadZero(this.usersec);
        clearInterval(this.userInterval);
      }
      //Plays audio when the timer ends
      if (
        this.userminshow == '00' &&
        (this.usersecshow == '01' ||
          this.usersecshow == '02' ||
          this.usersecshow == '03')
      ) {
        this.needsToPlay = true;
      }
      if (
        this.userminshow == '00' &&
        this.usersecshow == '00' &&
        this.needsToPlay &&
        this.needsToPlay == true
      ) {
        this.playaudio();
        this.needsToPlay = false;
      }
    }, 1000);
  }

  //pauses the timer
  stopTimer() {
    clearInterval(this.startTimer);
    this._BoardService.setTimerRunning(this.id, false).subscribe();
  }

  //stops the timer, sets the minutes:seconds to 00:00 and plays the alarmsound
  resetTimer() {
    clearInterval(this.startTimer);
    this._BoardService.setMinSec(this.id, '00', '00').subscribe();
    this.minshow = '00';
    this.secshow = '00';
    this._BoardService.setTimerRunning(this.id, false).subscribe();
  }

  //converts single digit numbers from 1 to 01 format
  leadZero(n: number) {
    if (n < 10) {
      return '0' + n.toString();
    } else {
      return n.toString();
    }
  }

  //Plays Audio if Timer Ends
  playaudio() {
    let audio = new Audio('assets/Sounds/Alarmtone.mp3');
    audio.volume = 0.3;
    audio.play();
  }

  toggleShow() {
    this.isShown = !this.isShown;
  }
}
