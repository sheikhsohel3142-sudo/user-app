import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, ObservableLike } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Product {
  url='http://localhost:3000/users';
  constructor(private http:HttpClient){
    console.log('This is Service');
  }

  getData():Observable<User[]>{
  
    return this.http.get<User[]>(this.url);
  }
 saveData(user:User):Observable<User>{
   return this.http.post<User>(this.url, user)
    
  }
 deleteData(id:string):Observable<User>{
   return this.http.delete<User>(`${this.url}/${id}`)
    
  }
 updateDate(id:string):Observable<User>{
  return this.http.get<User>(`${this.url}/${id}`)
 }
 saveUpdateData(user:User):Observable<User>{
  return this.http.put<User>(`${this.url}/${user.id}`,user)

 }
}
