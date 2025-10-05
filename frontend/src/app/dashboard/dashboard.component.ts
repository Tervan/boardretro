import { BoardDto } from './../dto/board.dto';
import { ColumnService } from '../services/columns.service';
import { UserService } from './../services/user.service';
import { BoardService } from '../services/board.service';
import { Component, OnInit, NgModule } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgForm } from '@angular/forms';
import {
  uniqueNamesGenerator,
  Config,
  colors,
  animals,
} from 'unique-names-generator';
import { formatCurrency } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  private modalRef: any;

  constructor(
    private modalService: NgbModal,
    private userService: UserService,
    private boardService: BoardService,
    private columnService: ColumnService,
    private router: Router
  ) {}

  // Config for unique name generator
  private boardNameConfig: Config = {
    dictionaries: [colors, animals],
    separator: ' ',
    length: 2,
    style: 'capital',
  };
  boards: BoardDto[] = [];
  boardName: string = '';
  columns: string[] = [];
  currentUser: any = {};
  votes: number = 3;
  columnGetsEditetd: boolean = false;
  indexOfEdited: number = 0;

  ngOnInit(): void {
    // Parse 'currenUser' back to Object
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    // gets User as response
    this.userService.getLoggedInUser(user.access_token).subscribe((res) => {
      this.currentUser = res;
      // loads all Boards of the current user from the DB and saves them into the array 'boards'
      this.boardService.getBoardsOfUser(res.userId).subscribe((data) => {
        this.boards = data;
      });
    });

    // resets column
    this.columns = [];
  }

  //removes the clicked column form the UI and the columns-array
  onDeleteClick(column: string): void {
    const index = this.columns.indexOf(column);
    this.columns.splice(index, 1);
    this.columnGetsEditetd = false;
  }

  onFormSubmit(form: NgForm): void {
    if (form.value.text.trim() == '')
      return alert('Column name can not be empty.');

    if (this.columns.includes(form.value.text) == true) {
      return alert('Column name already exists.');
    } else {
      this.columns.push(form.value.text);

      form.reset();
    }
  }

  //opens the modal, also sets a reference to it via 'modalRef'
  open(content: any): void {
    this.columnGetsEditetd = false;
    this.columns = ['What was good?', 'What was bad?', 'Action items'];
    this.refreshName();
    this.modalRef = this.modalService.open(content, {
      ariaLabelledBy: 'modal-basic-title',
    });
    // this.modalRef.result.then();
  }

  //generates a new name
  refreshName(): void {
    this.boardName = uniqueNamesGenerator(this.boardNameConfig);
  }

  //checks if the pressed button is a number or Backspace (keydown).
  //otherwise input will be prevented (preventDefault).
  validateInput(event: any): void {
    let input = event.key;
    if (input === 'Backspace' || !isNaN(input)) {
      this.votes = event.target.value;
    } else {
      event.preventDefault();
    }
  }

  //takes the acutal value of the input and assigns it to votes (change).
  //if the input field is empty votes will be set to the minum 1.
  configureVotes(event: any): void {
    let input = event.target.value;
    if (input === '') this.votes = 1;
    else this.votes = input;
  }

  /*- first takes all of the user inputs and creates a board acordingly
    - secondly saves the created columns in that board
    - thirdly navigates to the newly created board */
  saveBoard(): void {
    let board = {
      boardName: this.boardName,
      votes: this.votes,
      user: this.currentUser.userId,
    };
    let save = new Array();

    this.boardService.saveBoard(board).subscribe((res) => {
      for (let c of this.columns) {
        save.push({ columnName: c, board: res.id });
      }
      this.columnService.saveColumn(save).subscribe();
      this.modalRef.close(); //; modal.close('Save click')
      this.router.navigate(['/board', res.boardHashId]);
    });
  }

  //opens the Board that was clicked (value = board.boardHashId)
  openBoard(value: string) {
    this.router.navigate(['/board', value]);
  }

  //deletes the Board that was clicked in the Database; also removes it from the UI using filter (value = board.id)
  deleteBoard(value: number) {
    if (window.confirm('Do you really want to delete this board?')) {
      this.boardService.deleteBoard(value).subscribe();
      this.boards = this.boards.filter((board) => board.id !== value);
    }
  }

  //makes the Colum editable
  editColumn(column: string) {
    this.columnGetsEditetd = !this.columnGetsEditetd;
    let index = this.columns.indexOf(column);
    this.indexOfEdited = index;
  }

  //Saves the input as new column name
  saveEditedColumn(event: any, column: string, columnvalue: string): void {
    let index = this.columns.indexOf(column);
    if (columnvalue.trim() == '') {
      event.preventDefault();
      return alert('Column name can not be empty.');
    }
    if (
      this.columns.includes(columnvalue) == true &&
      this.columns[index] != columnvalue
    ) {
      event.preventDefault();
      return alert('Column name already exists.');
    } else {
      this.columns[index] = columnvalue;
      this.columnGetsEditetd = false;
      return;
    }
  }
}
