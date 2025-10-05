import { AuthenticationService } from './../services/authentication.service';
import { UpdateColumnDTO } from './../dto/updateColumn.dto';
import { ColumnService } from './../services/columns.service';
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  OnDestroy,
} from '@angular/core';
import { switchMap } from 'rxjs/operators';
import { timer } from 'rxjs';

@Component({
  selector: 'app-column',
  templateUrl: './column.component.html',
  styleUrls: ['./column.component.css'],
})
export class ColumnComponent implements OnInit, OnDestroy {
  constructor(
    private columnService: ColumnService,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit(): void {
    this.subscription = timer(1, 5000)
      .pipe(switchMap(() => this.columnService.getOne(this._columnID)))
      .subscribe((res) => {
        if (res === null) {
          return;
        }
        this.column = res;
        this.title = res.columnName;
      });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  column = {};
  getsEdited: boolean = false;
  getsEditedstarted: boolean = false;
  title: string = '';
  subscription: any;

  @Input()
  get columnID(): number {
    return this._columnID;
  }
  set columnID(boardID: number) {
    this._columnID = boardID;
  }
  private _columnID = -1;

  @Input()
  get columPosition(): number {
    return this._columPosition;
  }
  set columPosition(position: number) {
    this._columPosition = position;
  }
  private _columPosition = 0;
  @Output() onSaveNC = new EventEmitter<string>();
  //provides board-column with inputed name
  onSaveNewColumn(event: any): void {
    let output = event.target.value;
    if (output === '') return alert('Column can not be empty.');
    this.title = output;
    this.onSaveNC.emit(output);
  }

  @Output() loadC = new EventEmitter<void>();
  //calls the loadColumns function of board-column
  loadColumns(): void {
    this.loadC.emit();
  }

  @Output() deleted = new EventEmitter<number>();
  //calls the deleteColumn function of board-column and provides the columnID (=value)
  deleteColumn(value: number): void {
    this.deleted.emit(value);
  }

  //switches the boolean-value of 'getsEdited'
  editColumn(): void {
    this.getsEdited = !this.getsEdited;
  }

  //saves the newly inputed name as columnName in front- and backend
  saveEditedColumn(event: any): void {
    let newName: string = event.target.value;
    if (newName === this.title) {
      this.getsEdited = false;
      this.getsEditedstarted = false;
      return;
    }
    if (newName === '') {
      //this.getsEdited = false;
      return alert('Column can not be empty.');
    }
    if (newName.length > 20) newName = newName.substring(0, 20);
    this.title = newName;
    let update: UpdateColumnDTO = { columnName: newName };
    this.columnService.editColumn(this._columnID, update).subscribe();
    this.getsEdited = false;
    this.getsEditedstarted = false;
  }

  editColumnclickoutside() {
    if (this.getsEdited == true && this.getsEditedstarted == true) {
      this.getsEdited = false;
      this.getsEditedstarted = false;
    } else {
      this.getsEditedstarted = true;
    }
  }
  /* 
  //saves the newly inputed name as columnName in front- and backend
  saveEditedColumnclickoutside(newName: string){
    if (this.getsEdited==true &&this.getsEditedstarted==true){
      if ( newName === this.title) {
        this.getsEdited = false;
        this.getsEditedstarted=false;
        return;
      }
     let update: UpdateColumnDTO = { columnName: newName};
     this.columnService.editColumn(this._columnID, update).subscribe();
     this.getsEdited=false;
     this.getsEditedstarted=false;
    }else{this.getsEditedstarted=true;}
  }
 */
  isLoggedIn(): boolean {
    if (!this.authenticationService.isAuthenticated()) {
      return false;
    } else {
      return true;
    }
  }
}
