import { Component, EventEmitter, Input, Output, output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.scss'
})
export class ChildComponent {
  @Input() set parentData( value: any){
    this.parentName = value
  }

  @Output() childData = new EventEmitter()

  parentName: any = ''

  ngOnInit(){
    console.log(this.parentData);
    //this.parentName=this.parentData
  }

  inputValue(event: any){
    const inputValue = event.target.value
    this.childData.emit(inputValue)
  }
}
