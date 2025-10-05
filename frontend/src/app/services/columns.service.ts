import { UpdateColumnDTO } from './../dto/updateColumn.dto';
import { Observable } from 'rxjs';
import { CreateColumnDTO } from './../dto/createColumn.dto';
import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json',
  }),
};

@Injectable({
  providedIn: 'root',
})
export class ColumnService {
  dashboardURL = 'http://localhost:3000/column';

  constructor(private http: HttpClient) {}

  getOne(id: number): Observable<any> {
    return this.http.get(this.dashboardURL + `/${id}`);
  }

  getColumnsOfBoard(id: number): Observable<any> {
    return this.http.get(this.dashboardURL + `/ofBoard/${id}`);
  }

  saveColumn(column: CreateColumnDTO[]): Observable<any> {
    return this.http.post(this.dashboardURL, column, httpOptions);
  }

  editColumn(id: number, update: UpdateColumnDTO): Observable<any> {
    return this.http.patch(this.dashboardURL + `/${id}`, update, httpOptions);
  }

  deleteColumn(id: number): Observable<any> {
    return this.http.delete(this.dashboardURL + `/${id}`);
  }
}
