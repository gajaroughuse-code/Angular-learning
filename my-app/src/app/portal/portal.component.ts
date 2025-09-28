import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-portal',
  imports: [
    FormsModule ,
    NgClass,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './portal.component.html',
  styleUrl: './portal.component.scss'
})
export class PortalComponent {

  userName: string = 'gaja'
  importurl: string = "./assests/download.webp"
  img0: string = "./assests/download.webp"
  img1: string = "./assests/img1.webp"
  img2: string = "./assests/img2.webp"
  img3: string = "./assests/img3.webp"
  userSearch: any = 'apple'
  getInputValues(event: any){
    console.log(event.target.value);
    this.userSearch = event.target.value
  }
  imageselect(i:any){
    console.log(i)
  }
  Subscribe: boolean =  true
  sub(){
    this.Subscribe=!this.Subscribe
  }
  count:any = 0
  count1(){
    let prev=this.count
    this.count=this.count +1
    if(this.count<0 || this.count>30){
    this.count=prev
  }
  }
  count2(){
    let prev=this.count
    this.count=this.count -1
    if(this.count<0 || this.count>30){
    this.count=prev
  }
  }
  count3(){
    this.count=this.count =0
  }
  count4(){
    let prev=this.count
    this.count=this.count +5
    if(this.count<0 || this.count>30){
    this.count=prev
  }
  }
  count5(){
    let prev=this.count
    this.count=this.count -5
    if(this.count<0 || this.count>30){
    this.count=prev
  }
}
showme: any = true
show(){
  this.showme=!this.showme
}
UserInputValue: any ='Hello'
Personlist: any =['person 1', 'person 2','person 3','person 4','person 5']
AllItems: any=[
  { name: 'Gaja', mark: 5, location: 'Chennai'},
  { name: 'Saro', mark: 9, location: 'Kolkata'},
  { name: 'Keerthana', mark: 8, location: 'Mumbai'},
  { name: 'Abuja', mark: 3, location: 'Bangalore'},
  { name: 'Kodi', mark: 7, location: 'Chennai'}]
ShowStatus: any = true

myForm!: FormGroup
  constructor(
    private fb: FormBuilder
  ){
    this.myFormFun()
  }
  myFormFun(){
    this.myForm = this.fb.group({
      fName:[],
      lName: [],
      pin: []
    })
  }
  formList: any = []
  submit(){
    console.log(this.myForm.getRawValue());
    const result = this.myForm.getRawValue()
    this.formList.push(result)
    this.myForm.reset()
  }
}
