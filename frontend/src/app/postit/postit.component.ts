import { ActivatedRoute, ParamMap } from '@angular/router';
import { PostitDTO } from './../dto/postit.dto';
import { CreatePostitDTO } from './../dto/createpostit.dto';
import { NgForm } from '@angular/forms';
import { PostitService } from './../services/postit.service';
import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  OnDestroy,
} from '@angular/core';
import { retry, share, switchMap, takeUntil, windowWhen } from 'rxjs/operators';
import { Subject, timer } from 'rxjs';
import { flattenDiagnosticMessageText } from 'typescript';

@Component({
  selector: 'app-postit',
  templateUrl: './postit.component.html',
  styleUrls: ['./postit.component.css'],
})
export class PostitComponent implements OnInit, OnDestroy {
  constructor(
    private postitService: PostitService,
    private route: ActivatedRoute
  ) {}

  createpostits: string[] = [];
  postits: PostitDTO[] = [];
  postitvotes: number = 0;
  boardHashId: string = '';
  subscription: any;

  ngOnInit(): void {
    this.boardHashId = this.route.snapshot.paramMap.get('id')!;
    this.loadPostit();
    this.comparePostits();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  isTextarea = true;

  toggleTextarea(): void {
    this.isTextarea = !this.isTextarea;
  }

  onFormSubmit(form: NgForm): void {
    if (form.invalid) return alert('Postit should not be empty');
    // this.createpostits.push(form.value.text);
    let userInput = form.value.text;

    let save = new Array();
    let toPush: CreatePostitDTO = {
      postitText: userInput,
      postitVotes: this.postitvotes,
      column: this._columnID,
    };
    save.push(toPush);
    form.reset();
    this.postitService.savePostit(save).subscribe((data) => {
      this.postits.push(data[0]);
    });
    this.isTextarea = !this.isTextarea;
  }

  //loads postits of this._columnId from the backend
  loadPostit(): void {
    this.postitService.getPostitOfColumn(this._columnID).subscribe((res) => {
      this.postits = res;
    });
  }

  //works the same as the method 'compareColumns' in the board-column.component
  comparePostits(): void {
    this.subscription = timer(1, 5000)
      .pipe(
        switchMap(() => this.postitService.getPostitOfColumn(this._columnID))
      )
      .subscribe((res) => {
        let loaded: Array<any> = res;
        if (loaded.length > this.postits.length) {
          for (let i = this.postits.length; i < loaded.length; i++) {
            this.postits.push(loaded[i]);
          }
        } else if (loaded.length < this.postits.length) {
          let j: number = 0;
          for (let i = 0; i < this.postits.length; i++) {
            let currentP = this.postits[i];
            let loadedP = loaded[j];
            if (loadedP === undefined || loadedP.id !== currentP.id) {
              this.postits = this.postits.filter(
                (postit) => postit.id !== currentP.id
              );
              this.checkStorage(currentP.id);
            }
            j++;
          }
        }
      });
  }

  //deletes clicked postit (value = postit.id)
  deletePostit(value: number) {
    if (window.confirm('Do you really want to delete this postit?')) {
      this.postitService.deletePostit(value).subscribe();
      this.postits = this.postits.filter((postit) => postit.id !== value);

      this.checkStorage(value);
    }
  }

  //works the same as the 'checkStorage' method of the board-column.component
  checkStorage(value: number) {
    let givenVotes = sessionStorage.getItem(value.toString());
    let existingVotes = sessionStorage.getItem(this.boardHashId);
    if (givenVotes != null && existingVotes != null) {
      let newRemainingVotes = parseInt(existingVotes) + parseInt(givenVotes);
      sessionStorage.setItem(this.boardHashId, newRemainingVotes.toString());
    }
  }

  //emits the amount of remaining votes to the board-column component
  configureVotes(value: number): void {
    this.confVotes.emit(value);
  }

  @Input()
  get columnID(): number {
    return this._columnID;
  }
  set columnID(columnID: number) {
    this._columnID = columnID;
  }
  private _columnID = 0;

  @Output() confVotes = new EventEmitter<number>();

  @Input()
  get remVotes(): number {
    return this._remVotes;
  }
  set remVotes(remVotes: number) {
    this._remVotes = remVotes;
  }
  private _remVotes = 0;

  @Input()
  get columPosition(): number {
    return this._columPosition;
  }
  set columPosition(position: number) {
    this._columPosition = position;
    this.color = this.setPostitColor(position);
  }
  private _columPosition = 0;
  public color: string = '#80b8d6';

  // set the color capgemini for columns from list tertiary:
  //'#80b8d6','#c8ff16','#ff6327','#88d5ed','#6d64cc','#0f999c','#01d1d0','#cb2980','#00c37b','#ff7e83',
  cgColor = [
    'hsl(201, 51.2%, 67.1%, 0.8)',
    'hsl(17, 100%, 58%, 0.8)',
    'hsl(74, 100%, 54%, 0.8)',
    'hsl(194, 74%, 73%, 0.8)',
    'hsl(245, 50%, 60%, 0.8)',
    'hsl(181, 82%, 34%, 0.8)',
    'hsl(180, 99%, 41%, 0.8)',
    'hsl(328, 66%, 48%, 0.8)',
    'hsl(158, 100%, 38%, 0.8)',
    'hsl(358, 100%, 75%, 0.8)',
  ];

  setPostitColor(i: number) {
    if (i < this.cgColor.length) {
      return this.cgColor[i];
    }
    return this.cgColor[this.cgColor.length % i];
  }
}
