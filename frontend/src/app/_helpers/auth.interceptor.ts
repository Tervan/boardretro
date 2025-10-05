import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor() {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    // add authorization header with jwt token if available
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (currentUser.access_token) {
      const cloned = request.clone({
        headers: request.headers.set(
          'Authorization',
          'Bearer ' + currentUser.access_token
        ),
      });
      return next.handle(cloned);
    }

    return next.handle(request);
  }
}
