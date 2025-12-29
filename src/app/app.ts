import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product } from './service/product';

import { CommonModule, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
proData:User[]=[];
serviceUpdate:User|undefined;
 constructor(private productService:Product){}
 ngOnInit(){
  this.set();
 }

set(){
 this.productService.getData().subscribe({
  next: (value:User[]) => {
    this.proData=value;},
  error: (error) => {
    console.log(error);
  }
 });
 }
 addItem(user:User){
  if(!this.serviceUpdate){
  this.productService.saveData(user).subscribe({
    next:(value:User) =>{
     if(value){
      this.set();
     }
    }
  })
  }
  else{
  const userId = {...user, id:this.serviceUpdate.id};
  this.productService.saveUpdateData(userId).subscribe((data:User)=>{
  if(data){
    this.set();
  }
  
 })
  }
 
 }

 deleteData(id:string){
  this.productService.deleteData(id).subscribe((data:User)=>{
    if(data){
      this.set();  
    }
    

  }
   
  )
 }
 updateData(id:string){
  this.productService.updateDate(id).subscribe((data:any)=>{
    console.log(data);
    this.serviceUpdate=data;
  })
 }


}
