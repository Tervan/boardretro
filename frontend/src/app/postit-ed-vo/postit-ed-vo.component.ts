import { ActivatedRoute, ParamMap } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { PostitService } from './../services/postit.service';
import { UpdatePostitDTO } from './../dto/updatePostit.dto';
import {
  Component,
  OnInit,
  Input,
  EventEmitter,
  Output,
  OnDestroy,
} from '@angular/core';
import { UpdatePostitVotesDTO } from '../dto/updatePostitVotes.dto';
import { timer } from 'rxjs';

@Component({
  selector: 'app-postit-ed-vo',
  templateUrl: './postit-ed-vo.component.html',
  styleUrls: ['./postit-ed-vo.component.css'],
})
export class PostitEdVoComponent implements OnInit, OnDestroy {
  constructor(
    private postitService: PostitService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.boardHashId = this.route.snapshot.paramMap.get('id')!;
    this.subscription = timer(1, 5000)
      .pipe(switchMap(() => this.postitService.getOne(this._postitID)))
      .subscribe((res) => {
        if (res === null) {
          return;
        }
        this.postit = res.postitText;
        this.vote = res.postitVotes;

        let existingVotes = sessionStorage.getItem(this.boardHashId);
        if (existingVotes != null) {
          this._remVotes = parseInt(existingVotes);
        }
      });
    this.assignedVotes = sessionStorage.getItem(this._postitID.toString());
    if (this.assignedVotes != null) {
      this.givenVotes = parseInt(this.assignedVotes);
    }
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  boardHashId: string = '';
  getsEdited: boolean = false;
  getsEditedstarted: boolean = false;
  postit: string = '';
  vote: number = 0;
  givenVotes: number = 0;
  assignedVotes: any = {};
  subscription: any;

  //increases total votes (backend) and givenVotes (user), also decrease the remaining votes (sessionStorage)
  votePostit(): void {
    if (this._remVotes === 0) return;
    this.postitService.getOne(this._postitID).subscribe((res) => {
      this.vote = res.postitVotes + 1;
      //this.vote = this.vote + 1;
      this.givenVotes = this.givenVotes + 1;
      this.confVotes.emit(this._remVotes - 1);

      sessionStorage.setItem(
        this._postitID.toString(),
        this.givenVotes.toString()
      );

      sessionStorage.setItem(this.boardHashId, (this._remVotes - 1).toString());

      let update: UpdatePostitVotesDTO = { postitVotes: this.vote };
      this.postitService.votesPostit(this._postitID, update).subscribe();
    });
  }

  //inverse of votePostit
  unvotePostit(): void {
    this.postitService.getOne(this._postitID).subscribe((res) => {
      this.vote = res.postitVotes - 1;
      //this.vote = this.vote - 1;
      this.givenVotes = this.givenVotes - 1;

      sessionStorage.setItem(
        this._postitID.toString(),
        this.givenVotes.toString()
      );

      sessionStorage.setItem(this.boardHashId, (this._remVotes + 1).toString());
      this.confVotes.emit(this._remVotes + 1);

      let update: UpdatePostitVotesDTO = { postitVotes: this.vote };
      this.postitService.votesPostit(this._postitID, update).subscribe();
    });
  }

  //switches boolean value of 'getsEdited'
  editPostit(): void {
    this.getsEdited = !this.getsEdited;
  }

  @Output() deleted = new EventEmitter<number>();
  //emits the value (=postit.id) of the postit that's got to be deleted to the postit.component
  deletePostit(value: number): void {
    this.deleted.emit(value);
  }

  //takes the edited innerHTML as new postitText and also saves it into the backend
  saveEditedPostit(event: any): void {
    let newPostit: string = event.target.innerHTML;
    if (newPostit === this.postit) {
      this.getsEdited = false;
      this.getsEditedstarted = false;
      return;
    }
    if (newPostit === '') {
      //this.getsEdited = false;
      return alert('Postit can not be empty.');
    }
    this.postit = newPostit;
    let update: UpdatePostitDTO = { postitText: newPostit };
    this.postitService.editPostit(this._postitID, update).subscribe();
    this.getsEdited = false;
    this.getsEditedstarted = false;
  }

  editPostitclickoutside() {
    if (this.getsEdited == true && this.getsEditedstarted == true) {
      this.getsEdited = false;
      this.getsEditedstarted = false;
    } else {
      this.getsEditedstarted = true;
    }
  }
  //für die Zukunft
  /* 
  saveEditedPostitClickOutside(edittext: string){
    if (this.getsEdited==true &&this.getsEditedstarted==true){
      this.postit=edittext;
     let update: UpdatePostitDTO = { postitText: edittext};
     this.postitService.editPostit(this._postitID, update).subscribe();
     this.getsEdited=false;
     this.getsEditedstarted=false;
    }else{this.getsEditedstarted=true;}
  }
 */
  @Input()
  get postitID(): number {
    return this._postitID;
  }
  set postitID(postitID: number) {
    this._postitID = postitID;
  }
  private _postitID = 0;

  @Output() confVotes = new EventEmitter<number>();

  @Input()
  get remVotes(): number {
    return this._remVotes;
  }
  set remVotes(remVotes: number) {
    this._remVotes = remVotes;
  }
  private _remVotes = 0;
}
