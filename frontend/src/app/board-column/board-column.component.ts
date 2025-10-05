import { PostitService } from './../services/postit.service';
import { AuthenticationService } from './../services/authentication.service';
import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  OnDestroy,
} from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { timer } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { ColumnDTO } from '../dto/column.dto';
import { CreateColumnDTO } from '../dto/createColumn.dto';
import { ColumnService } from '../services/columns.service';
@Component({
  selector: 'app-board-column',
  templateUrl: './board-column.component.html',
  styleUrls: ['./board-column.component.css'],
})
export class BoardColumnComponent implements OnInit, OnDestroy {
  constructor(
    private columnService: ColumnService,
    private postitService: PostitService,
    private router: Router,
    private route: ActivatedRoute,
    private authenticationService: AuthenticationService
  ) {}

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  columnsArray: ColumnDTO[] = [];
  public isCollapsed = true;
  currentURL: string = '';
  boardHashId: string = '';
  loadedColumns: ColumnDTO[] = [];
  subscription: any;

  ngOnInit(): void {
    this.boardHashId = this.route.snapshot.paramMap.get('id')!;
    this.loadColumns();
    this.compareColumns();

    const parsedUrl = new URL(window.location.href);
    const baseUrl = parsedUrl.origin;
    this.currentURL = baseUrl + this.router.url;
  }

  isLoggedIn(): boolean {
    if (this.authenticationService.isAuthenticated()) {
      return true;
    } else {
      return false;
    }
  }

  //loads column for board with "boardID", setTimeout is used as a buffer for the backend to hash the ID
  async loadColumns(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 250));
    this.columnService.getColumnsOfBoard(this._boardID).subscribe((res) => {
      this.columnsArray = res;
    });

    this.createCAktive = false;
  }

  //compares the currently shown columns (columnsArray) with the columns in the backend (loadedColumns)
  compareColumns(): void {
    this.subscription = timer(1, 5000)
      .pipe(
        switchMap(() => this.columnService.getColumnsOfBoard(this._boardID))
      )
      .subscribe((res) => {
        this.loadedColumns = res;
        //if there are more columns in the backend than shown aka new column got added
        if (this.loadedColumns.length > this.columnsArray.length) {
          //loads only the new columns that got created
          for (
            let i = this.columnsArray.length;
            i < this.loadedColumns.length;
            i++
          ) {
            this.columnsArray.push(this.loadedColumns[i]);
          }
          //if there are fewer columns in the backend than shown aka column got deleted
        } else if (
          !this.createCAktive &&
          this.loadedColumns.length < this.columnsArray.length
        ) {
          //removes only the deleted columns from the UI (prevents loss of input if all columns get hard reloaded)
          let j: number = 0;
          for (let i = 0; i < this.columnsArray.length; i++) {
            let currentC = this.columnsArray[i];
            let currentL = this.loadedColumns[j];
            if (
              currentL === undefined ||
              currentL.columnName !== currentC.columnName
            ) {
              this.columnsArray = this.columnsArray.filter(
                (column) => column.id !== currentC.id
              );
            }
            j++;
          }
        }
      });
  }

  // Takes the passed value from another component and stores it in the variable boardID
  @Input()
  get boardID(): number {
    return this._boardID;
  }
  set boardID(boardID: number) {
    this._boardID = boardID;
  }
  private _boardID = 0;

  createCAktive: boolean = false;

  // If button "new column" is clicked, creates new column with id=0 and scroll to this element
  //setTimeout is used as a buffer so the html-element gets created before it gets referenced by 'scrollColumn' (to prevent undefined)
  async onNewColum(): Promise<void> {
    this.columnsArray.push({ columnName: 'New column', id: 0 });
    this.createCAktive = true;
    await new Promise((resolve) => setTimeout(resolve, 100));
    let scrollColumn = document.getElementsByClassName(
      'colum-headline-editable'
    );
    scrollColumn[0].scrollIntoView({ behavior: 'smooth' });
  }

  //  Save column to the ColumnArray for boardID; 'name' is the name of the column to be added
  onSaveNewColumn(name: string): void {
    this.createCAktive = false;
    this.columnsArray.find((columnToFind, index) => {
      if (columnToFind.id === 0) {
        this.columnsArray[index].columnName = name;
        let tmp: CreateColumnDTO[] = [
          {
            columnName: name,
            board: this._boardID,
          },
        ];
        this.columnService.saveColumn(tmp).subscribe((res) => {
          this.columnsArray.find((column, index) => {
            if (column.id === 0) {
              this.columnsArray[index].id = res[0].id;
            }
          });
        });
      }
    });
  }

  //deletes the clicked column (value = coloumn.id) aswell as all of the included postits
  delete(value: number): void {
    if (window.confirm('Delete this column and all of its postits?')) {
      this.columnService.deleteColumn(value).subscribe();
      this.columnsArray = this.columnsArray.filter(
        (column) => column.id !== value
      );

      this.postitService.getPostitOfColumn(value).subscribe((res) => {
        for (let a of res) {
          this.checkStorage(a.id);
        }
      });
    }
  }

  //checks the sessionStorage to regain all given votes of deleted postits (value = postit.id)
  checkStorage(value: number): void {
    let givenVotes = sessionStorage.getItem(value.toString());
    let existingVotes = sessionStorage.getItem(this.boardHashId);
    if (givenVotes != null && existingVotes != null) {
      let newRemainingVotes = parseInt(existingVotes) + parseInt(givenVotes);
      sessionStorage.setItem(this.boardHashId, newRemainingVotes.toString());
    }
  }

  //emits the amount of remaining votes to the board component
  configureVotes(value: number): void {
    this.confVotes.emit(value);
  }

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
