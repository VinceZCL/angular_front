import { Injectable } from '@angular/core';
import { Report } from './report.model';
import { Today } from './today.model';

@Injectable({
  providedIn: 'root'
})
export class ReporterService {

  constructor() { }

  reports : Report[] = [];

  addReport(rep : Report) : void {
    this.reports.push(rep);
  }

  getReport() : Report[] {
    return this.reports;
  }

  isYesterday(date: Date) : boolean {
    let today = new Date();
    let yesterday = new Date(today);
    yesterday.setDate(today.getDate()-1);
    return date.toDateString() === yesterday.toDateString();
  }

  getYesterdayToday() : Today[] {
    let ytd = this.reports.find(report => this.isYesterday(new Date(report.date)));
    if (ytd) {
      return ytd.today;
    } else {
      return [];
    }
  }

  getItems(today : Today[]) : string[] {
    let items = today.map(entry => entry.item.trim());
    return items;
  }

}
