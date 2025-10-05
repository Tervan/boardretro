import { UpdatePostitVotesDTO } from './../dto/updatePostitVotes.dto';
import { UpdatePostitDTO } from './../dto/updatePostit.dto';
import { CreatePostitDTO } from './../dto/createpostit.dto';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
};

@Injectable({
  providedIn: 'root',
})
export class PostitService {
  postitURL = 'http://localhost:3000/postit';
  votesURL = 'http://localhost:3000/postit/votes';

  constructor(private http: HttpClient) {}

  getPostitOfColumn(id: number): Observable<any> {
    return this.http.get(this.postitURL + `/ofColumn/${id}`);
  }

  savePostit(postit: CreatePostitDTO[]): Observable<any> {
    return this.http.post(this.postitURL, postit, httpOptions);
  }

  deletePostit(id: number): Observable<any> {
    return this.http.delete(this.postitURL + `/${id}`);
  }

  editPostit(id: number, update: UpdatePostitDTO): Observable<any> {
    return this.http.patch(this.postitURL + `/${id}`, update, httpOptions);
  }

  votesPostit(id: number, update: UpdatePostitVotesDTO): Observable<any> {
    return this.http.patch(this.votesURL + `/${id}`, update, httpOptions);
  }

  getOne(id: number): Observable<any> {
    return this.http.get(this.postitURL + `/${id}`);
  }
}
