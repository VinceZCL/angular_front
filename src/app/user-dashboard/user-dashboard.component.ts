import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormControl, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ReporterService } from '../reporter.service';
import { Report } from '../report.model';
import { Today } from '../today.model';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-user-dashboard',
  imports: [ReactiveFormsModule, NgStyle],
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.css'
})
export class UserDashboardComponent implements OnInit {
  form: FormGroup;
  reports!: Report[];
  ytdtd: Today[] = [];
  inputFocused: boolean[] = [];
  jiraMessage : string = "Any Jira ticket? Paste URL here!";

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      yesterday: this.fb.array([]),
      today: this.fb.array([]),
      blockers: this.fb.array([])
    });
  }

  private reporter = inject(ReporterService);

  ngOnInit() {
    this.initSection(this.yesterday);
    this.initSection(this.today);
    this.initSection(this.blockers);

    let ytd = new Date();
    ytd.setDate(ytd.getDate() - 1);
    let newrep: Report = {
      date: ytd,
      yesterday: [],
      today: [{ "item": "Read docs", "jira": "https://pay-net.atlassian.net/browse/DG-4172" }, { "item": "Inspect Sonar", "jira": "https://pay-net.atlassian.net/browse/DG-4164" }],
      blockers: []
    };
    this.reporter.addReport(newrep);

    this.reports = this.reporter.getReport();
    this.ytdtd = this.reporter.getYesterdayToday();

  }

  get yesterday(): FormArray {
    return this.form.get("yesterday") as FormArray;
  }

  get today(): FormArray {
    return this.form.get("today") as FormArray;
  }

  get blockers(): FormArray {
    return this.form.get("blockers") as FormArray;
  }

  initSection(section: FormArray) {
    section.push(this.createPair(section));
  }

  createPair(section: FormArray): FormGroup {
    let group = this.fb.group({
      item: [""],
      jira: [""]
    });
    let index = section.length;
    this.inputFocused[index] = false;
    group.get("item")?.valueChanges.subscribe(() => {
      this.updateInputs(section);
    });
    return group;
  }

  updateInputs(section: FormArray) {
    let controls = section.controls as FormGroup[];
    let last = controls[controls.length - 1];
    let lastItem = last.get("main")?.value.trim();
    if (lastItem !== "") {
      section.push(this.createPair(section));
    }

    while (section.length > 1
      && controls[controls.length - 1].get("item")?.value.trim() === ""
      && controls[controls.length - 2].get("item")?.value.trim() === "") {
      section.removeAt(section.length - 1);
    }
  }

  submitForm() {
    let result = {
      date: new Date(),
      yesterday: this.getValues(this.yesterday),
      today: this.getValues(this.today),
      blockers: this.getValues(this.blockers)
    };

    if (result.yesterday.length > 0 && result.today.length > 0) {
      console.log("Submitted Data:", result);
      this.reporter.addReport(result);
      this.reports = this.reporter.getReport();
      this.resetForm();
    } else {
      alert("Missing entry for Yesterday or Today.");
    }

  }

  getValues(section: FormArray): { item: string; jira: string }[] {
    return section.controls
      .map(control => control.value)
      .filter(entry =>
        entry.item.trim() !== "" || entry.jira.trim() !== ""
      );
  }

  resetForm() {
    let sections = [this.yesterday, this.today, this.blockers];
    for (let section of sections) {
      section.clear();
      this.initSection(section);
    }
  }

  selectSuggestion(today: Today, index: number): void {
    let group = this.yesterday.at(index) as FormGroup;
    group.get("item")?.setValue(today.item);
    group.get("jira")?.setValue(today.jira);
  }

  setBlur(index: number) {
    setTimeout(() => {
      this.inputFocused[index] = false;
    }, 100);
  }

}