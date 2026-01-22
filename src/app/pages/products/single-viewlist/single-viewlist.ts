import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../../../apiservice';
import { Router } from '@angular/router';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-single-viewlist',
  imports: [CurrencyPipe],
  templateUrl: './single-viewlist.html',
  styleUrl: './single-viewlist.css',
})
export class SingleViewlist implements OnInit {
  product: any;
  constructor(private apiservice: Apiservice, private route: ActivatedRoute, private cdr: ChangeDetectorRef,private router:Router) {}
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if(id){
       this.apiservice.getSingleProduct(id).subscribe((data:any)=>{
         this.product=data; 
          console.log(data)
          this.cdr.detectChanges();
            });
    }
  }
}
