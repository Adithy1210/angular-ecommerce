import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import{ Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  private apiUrl = 'https://fakestoreapi.com/products/category/electronics';
  private baseUrl = 'https://fakestoreapi.com/products';
  
  constructor(private http: HttpClient) {}

  getElectronics(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getAllGadgets(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  searchProducts(query: string): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getSingleProduct(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }
}