import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import {
  ApexChart,
  ApexDataLabels,
  ApexLegend,
  ApexNonAxisChartSeries,
  ApexPlotOptions,
  ApexStroke
} from 'ng-apexcharts';

export type DonutChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  colors: string[];
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  legend: ApexLegend;
};

@Component({
  selector: 'app-revenue-donut',
  templateUrl: './revenue-donut.component.html',
  styleUrls: ['./revenue-donut.component.scss']
})
export class RevenueDonutComponent {
 @Input() darkMode = false;
  @Input() seriesData: number[] = [28, 12, 8, 52];

  services = [
    { name: 'Service 1', color: '#623CE8' },
    { name: 'Service 2', color: '#C2B0FA' },
    { name: 'Service 3', color: '#E2DCFC' },
    { name: 'Service 4', color: '#EAE6FD' }
  ];

  chartOptions: DonutChartOptions;

  constructor() {
    this.chartOptions = this.buildOptions();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['darkMode'] || changes['seriesData']) {
      this.chartOptions = this.buildOptions();
    }
  }

  private buildOptions(): DonutChartOptions {
    return {
      series: this.seriesData,
      chart: {
        type: 'donut',
        height: 225,
        fontFamily: 'Plus Jakarta Sans, sans-serif'
      },
      labels: ['Service 1', 'Service 2', 'Service 3', 'Service 4'],
      colors: this.services.map(s => s.color),
      stroke: {
        width: 4,
        colors: [this.darkMode ? '#1f2133' : '#ffffff']
      },
      dataLabels: { enabled: false },
      plotOptions: {
        pie: {
          startAngle: -100,
          donut: {
            size: '52%'
          }
        }
      },
      legend: { show: false }
    };
  }
}
