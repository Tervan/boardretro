import { CreateBoardDTO } from './../dto/createBoard.dto';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BoardDto } from '../dto/board.dto';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
};

@Injectable({
  providedIn: 'root',
})
export class BoardService {
  boardURL = 'http://localhost:3000/board';

  constructor(private http: HttpClient) {}

  //no longer used
  /*   getAllBoards(): Observable<any> {
    return this.http.get(this.boardURL);
  } */

  getBoardsOfUser(id: number): Observable<any> {
    return this.http.get(this.boardURL + `/ofUser/${id}`);
  }

  getOneBoard(id: number): Observable<any> {
    return this.http.get(this.boardURL + `/${id}`);
  }

  getOneBoardByHash(boardHashId: string): Observable<any> {
    return this.http.get(this.boardURL + `/byHash/${boardHashId}`);
  }

  saveBoard(board: CreateBoardDTO): Observable<any> {
    return this.http.post(this.boardURL, board, httpOptions);
  }

  deleteBoard(id: number): Observable<any> {
    return this.http.delete(this.boardURL + `/${id}`);
  }

  setMinSec(id: number, min: string, sec: string): Observable<any> {
    return this.http.patch(
      this.boardURL + `/setMinSec/${id}/${min}/${sec}`,
      {},
      httpOptions
    );
  }

  setTimerRunning(id: number, bool: Boolean): Observable<any> {
    return this.http.patch(
      this.boardURL + `/setIsTimerRunning/${id}/${bool}`,
      {},
      httpOptions
    );
  }
}
