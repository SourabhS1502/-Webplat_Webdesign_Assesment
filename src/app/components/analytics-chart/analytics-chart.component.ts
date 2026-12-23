import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexGrid,
  ApexLegend,
  ApexPlotOptions,
  ApexStroke,
  ApexXAxis,
  ApexYAxis
} from 'ng-apexcharts';

export type BarChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  plotOptions: ApexPlotOptions;
  dataLabels: ApexDataLabels;
  stroke: ApexStroke;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  grid: ApexGrid;
  colors: string[];
  legend: ApexLegend;
};

@Component({
  selector: 'app-analytics-chart',
  templateUrl: './analytics-chart.component.html',
  styleUrls: ['./analytics-chart.component.scss']
})
export class AnalyticsChartComponent {
  @Input() darkMode = false;
  @Input() incomeData: number[] = [39500, 31200, 34100, 32300, 43400, 30500, 48800, 29800];
  @Input() outcomeData: number[] = [30000, 36800, 26500, 46800, 34100, 24100, 36200, 33200];

  chartOptions: BarChartOptions;

  constructor() {
    this.chartOptions = this.buildOptions();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['darkMode'] || changes['incomeData'] || changes['outcomeData']) {
      this.chartOptions = this.buildOptions();
    }
  }

  private buildOptions(): BarChartOptions {
    const labelColor = this.darkMode ? '#9da3b8' : '#7c8293';
    const gridColor = this.darkMode ? '#2e3148' : '#e4e7ef';

    return {
      series: [
        { name: 'Outcome', data: this.outcomeData },
        { name: 'Income', data: this.incomeData }
      ],
      chart: {
        type: 'bar',
        height: 280,
        toolbar: { show: false },
        fontFamily: 'Plus Jakarta Sans, sans-serif'
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '46%',
          borderRadius: 4,
          borderRadiusApplication: 'end'
        }
      },
      dataLabels: { enabled: false },
      stroke: {
        show: true,
        width: 4,
        colors: ['transparent']
      },
      colors: ['#DFD9FA', '#582CE8'],
      xaxis: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: {
          style: { colors: labelColor, fontSize: '12px' }
        }
      },
      yaxis: {
        min: 10000,
        max: 50000,
        tickAmount: 4,
        labels: {
          style: { colors: labelColor, fontSize: '12px' },
          formatter: (val: number) => `${Math.round(val / 1000)}K`
        }
      },
      grid: {
        borderColor: gridColor,
        strokeDashArray: 4,
        yaxis: { lines: { show: true } }
      },
      legend: { show: false }
    };
  }
}
