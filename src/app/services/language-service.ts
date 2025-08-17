import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

private currentLanguage: BehaviorSubject<string>;
  public language: Observable<string>;

  constructor() {
    const savedLang = localStorage.getItem('lang') || 'en';
    this.currentLanguage = new BehaviorSubject<string>(savedLang);
    this.language = this.currentLanguage.asObservable();
  }
  setLanguage(lang: string): void {
    this.currentLanguage.next(lang);
    localStorage.setItem('lang', lang);
  }
  getLanguage(): string {
    return this.currentLanguage.value;
  }
}
