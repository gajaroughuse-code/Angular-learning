import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-portal',
  imports: [
    FormsModule ,
    NgClass,
    ReactiveFormsModule,
    FormsModule,
    ChildComponent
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
  editId: any = null
  PersonName: any = 'Gaja SN'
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
  myFormFun( data ? : any ){
    this.myForm = this.fb.group({
      fName:[data ? data.fName : ''],
      lName: [data ? data.lName : ''],
      pin: [data ? data.pin : '']
    })
  }
  formList: any = []
  submit(){
    console.log(this.myForm.getRawValue());
    const result = this.myForm.getRawValue()
    if(this.editId == null){
      this.formList.push(result);
    }
    else{
      this.formList.splice(this.editId, 1, result)
      this.editId = null
    }
    this.myForm.reset()
  }
  deleteRecord(index: any){ 
    if(this.editId == index){
      alert("this is already in edit mode");
      return;
    }
    if(index<this.editId){
      this.editId--;
    }
    this.formList.splice(index, 1)
  }
  editRecord(data: any, index: any){
    console.log(data);
    console.log(index);
    this.myFormFun(data)
    this.editId = index
  }
  changeName(){
    if(this.PersonName == 'gaja SN'){
      this.PersonName='gaja'
    }
    else{
      this.PersonName='gaja SN'
    }
  }
  childData: any
  getChildData(data: any){
    console.log(data)
    this.childData = data
  }
}
