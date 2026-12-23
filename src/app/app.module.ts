import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';

import { NgApexchartsModule } from 'ng-apexcharts';
import { CalendarModule } from 'primeng/calendar';
import { DropdownModule } from 'primeng/dropdown';

import { AppComponent } from './app.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { HeaderComponent } from './layout/header/header.component';
import { FilterBarComponent } from './components/filter-bar/filter-bar.component';
import { AnalyticsChartComponent } from './components/analytics-chart/analytics-chart.component';
import { RevenueDonutComponent } from './components/revenue-donut/revenue-donut.component';
import { TransactionReportComponent } from './components/transaction-report/transaction-report.component';
import { StateCardComponent } from './components/state-card/state-card.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    HeaderComponent,
    FilterBarComponent,
    AnalyticsChartComponent,
    RevenueDonutComponent,
    TransactionReportComponent,
    StateCardComponent,
    DashboardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    NgApexchartsModule,
    CalendarModule,
    DropdownModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }