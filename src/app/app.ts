import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Importamos os componentes da TOTVS
import { PoModule, PoChartType, PoChartSerie, PoTableColumn } from '@po-ui/ng-components';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PoModule], // <- Removemos o RouterOutlet daqui para limpar o aviso
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App { // <- AQUI ESTÁ A MÁGICA: Mudamos de AppComponent para apenas App
  
  // --- 1. GRÁFICO DE ROSQUINHA (Assuntos) ---
  graficoTipo: PoChartType = PoChartType.Donut;
  graficoAssuntos: Array<PoChartSerie> = [
    { label: 'Dúvida de Regra de Negócio', data: 40, color: 'color-02' },
    { label: 'Erro de Sistema (Bug)', data: 35, color: 'color-07' },
    { label: 'Solicitação de Acesso', data: 25, color: 'color-08' }
  ];

  // --- 2. GRÁFICO DE LINHAS (Volume dos últimos 7 dias) ---
  graficoLinhaTipo: PoChartType = PoChartType.Line;
  graficoVolume: Array<PoChartSerie> = [
    { label: 'Tickets Abertos', data: [10, 15, 8, 22, 18, 12, 45], color: 'color-08' }, // Amarelo
    { label: 'Tickets Resolvidos', data: [12, 10, 15, 18, 20, 15, 30], color: 'color-11' } // Verde
  ];

  // --- 3. TABELA (Tickets Críticos) ---
  tabelaColunas: Array<PoTableColumn> = [
    { property: 'id', label: 'Chamado', width: '10%' },
    { property: 'cliente', label: 'Cliente', width: '25%' },
    { property: 'assunto', label: 'Assunto' },
    { 
      property: 'status', 
      label: 'Status', 
      type: 'label', 
      labels: [
        { value: 'SLA Estourado', color: 'color-07', label: 'SLA Estourado' },
        { value: 'Parado', color: 'color-08', label: 'Parado (>48h)' }
      ]
    },
    { property: 'dias', label: 'Dias Abertos', type: 'number', width: '15%' }
  ];

  tabelaDados: Array<any> = [
    { id: '#1045', cliente: 'Cliente A (Varejo)', assunto: 'Erro na emissão de nota', status: 'SLA Estourado', dias: 5 },
    { id: '#1089', cliente: 'Cliente B (Indústria)', assunto: 'Dúvida no fechamento do mês', status: 'Parado', dias: 3 },
    { id: '#1102', cliente: 'Cliente C (Serviços)', assunto: 'Sistema lento após atualização', status: 'SLA Estourado', dias: 4 }
  ];

}