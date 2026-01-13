import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { User } from '../models/user.model';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000/users';

  constructor(
    private http: HttpClient,
    private notificationService: NotificationService
  ) { }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl).pipe(
      catchError(error => {
        this.notificationService.error('Erreur', 'Impossible de charger les utilisateurs');
        return throwError(() => error);
      })
    );
  }

  getUser(id: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        this.notificationService.error('Erreur', 'Utilisateur introuvable');
        return throwError(() => error);
      })
    );
  }

  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user).pipe(
      tap(() => {
        this.notificationService.success('Succès', 'Utilisateur créé avec succès !');
      }),
      catchError(error => {
        this.notificationService.error('Erreur', 'Impossible de créer l\'utilisateur');
        return throwError(() => error);
      })
    );
  }

  updateUser(id: string, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user).pipe(
      tap(() => {
        this.notificationService.success('Succès', 'Utilisateur mis à jour avec succès !');
      }),
      catchError(error => {
        this.notificationService.error('Erreur', 'Impossible de mettre à jour l\'utilisateur');
        return throwError(() => error);
      })
    );
  }

  deleteUser(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.notificationService.success('Succès', 'Utilisateur supprimé avec succès !');
      }),
      catchError(error => {
        this.notificationService.error('Erreur', 'Impossible de supprimer l\'utilisateur');
        return throwError(() => error);
      })
    );
  }
}
