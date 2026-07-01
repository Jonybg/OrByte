import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChartConfiguration, ChartType } from 'chart.js';
import { EstadisticasService } from '../../../../core/services/estadisticas.service';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { AlertsService } from '../../alerts/alert.component';
import { DateRangePipe } from '../../../pipes/datarange.pipe';
interface PublicacionUsuario {
  username: string;
  cantidad: number;
}

interface ComentarioLapso {
  fecha: string;
  cantidad: number;
}

interface ComentarioPublicacion {
  titulo: string;
  cantidad: number;
}

@Component({
  selector: 'app-estadisticas',
  standalone: true,
  imports: [FormsModule,BaseChartDirective,DateRangePipe],
  providers: [provideCharts(withDefaultRegisterables())],
  templateUrl: './estadisticas.html',
  styleUrl: './estadisticas.css',
})
export class Estadisticas {
  private alerts = inject(AlertsService);
  private estadisticasService = inject(EstadisticasService);

  desde = '';
  hasta = '';


  barChartType: ChartType = 'bar';

  barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
  
    datasets: [
      {
        data: [],
        label: 'Publicaciones'
      }
    ]
  };


  lineChartType: ChartType = 'line';

  lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Comentarios'
      }
    ]
  };


  pieChartType: ChartType = 'pie';

  pieChartData: ChartConfiguration<'pie'>['data'] = {
    labels: [],
    datasets: [
      {
        data: []
      }
    ]
  };


  buscar() {
    if (!this.desde || !this.hasta) {
      this.alerts.errorGenerico('Seleccione ambas fechas');
      return;
    }

    this.cargarPublicaciones();
    this.cargarComentariosLapso();
    this.cargarComentariosPublicacion();
  }


  cargarPublicaciones() {
    this.estadisticasService
      .publicacionesPorUsuario(this.desde, this.hasta)
      .subscribe({
        next: (data: PublicacionUsuario[]) => {
          console.log(data)

          this.barChartData = {
            labels: data.map(x => x.username),
            datasets: [
              {
                data: data.map(x => x.cantidad),
                label: 'Publicaciones'
              }
            ]
          };

        },
        error: (err) => console.error('Error publicaciones:', err)
      });
  }


cargarComentariosLapso() {
    this.estadisticasService
      .comentariosPorLapso(this.desde, this.hasta)
      .subscribe({
        next: (data: ComentarioLapso[]) => {

          this.lineChartData = {
            labels: data.map(x => x.fecha),
            datasets: [
              {
                data: data.map(x => x.cantidad),
                label: 'Comentarios por día',
                fill: true,
                tension: 0.4
              }
            ]
          };

        },
        error: (err) => console.error(err)
      });
  }


  cargarComentariosPublicacion() {
    this.estadisticasService
      .comentariosPorPublicacion(this.desde, this.hasta)
      .subscribe({
        next: (data: ComentarioPublicacion[]) => {

          this.pieChartData = {
            labels: data.map(x => x.titulo),
            datasets: [
              {
                data: data.map(x => x.cantidad)
              }
            ]
          };

        },
        error: (err) => console.error('Error comentarios publicacion:', err)
      });
  }

}