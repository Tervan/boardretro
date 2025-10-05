import { BoardService } from './../services/board.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';

@Component({
  selector: 'app-board',
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.css'],
})
export class BoardComponent implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private boardService: BoardService
  ) {}

  id: number = 0;
  boardHashId: string = '';
  boardName: string | null = '';
  public isCollapsed = true;
  //currentURL: string = '';
  remVotes: number = 0;

  ngOnInit(): void {
    //read 'id' parameter of the URL
    this.route.paramMap.subscribe((params: ParamMap) => {
      let currentId = params.get('id');
      if (typeof currentId === 'string') {
        //null-Checker
        this.boardHashId = currentId;
      } else {
        //null-Handler, maybe redirect the user to page not found instead
        return;
      }
    });
    //search the board referred by the id
    this.boardService.getOneBoardByHash(this.boardHashId).subscribe((res) => {
      this.boardName = res.boardName;
      this.id = res.id;
      this.remVotes = res.votes;
      this.presetVotes();
    });
  }

  //initializes session storage for all of one user's remaining votes on the board
  //if user re-joins the page (else-case), the remaining votes in the session storage get loaded
  presetVotes() {
    let it = sessionStorage.getItem(this.boardHashId);
    if (it === null) {
      sessionStorage.setItem(this.boardHashId, this.remVotes.toString());
    } else {
      this.remVotes = parseInt(it);
    }
  }

  //sets the amount of the remaining votes based on the value
  configureVotes(value: number) {
    this.remVotes = value;
  }
}
