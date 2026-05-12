import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { PoModule, PoChartType, PoChartSerie, PoTableColumn } from '@po-ui/ng-components';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PoModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  // Injetando o HttpClient para fazer o GET na API
  private http = inject(HttpClient);

  graficoTipo: PoChartType = PoChartType.Donut;
  graficoAssuntos: Array<PoChartSerie> = [];

  graficoLinhaTipo: PoChartType = PoChartType.Line;
  graficoVolume: Array<PoChartSerie> = [
    { label: 'Tickets Abertos', data: [10, 15, 8, 22, 18, 12, 45], color: 'color-08' }, 
    { label: 'Tickets Resolvidos', data: [12, 10, 15, 18, 20, 15, 30], color: 'color-11' } 
  ];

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

  // A tabela começa vazia
  tabelaDados: Array<any> = [];

  // Método que roda assim que o componente carrega na tela
  ngOnInit() {
    this.carregarDadosZendesk();
  }

  carregarDadosZendesk() {
    // Fazendo a requisição (GET) para a API 
    this.http.get<any[]>('http://localhost:3000/tickets').subscribe({
      next: (dados) => {
        // Preenche a tabela com os dados que vieram do db.json
        this.tabelaDados = dados;
        
        // Vamos preencher o gráfico de Rosquinha com uma contagem simples simulada baseada nos dados lidos
        this.graficoAssuntos = [
          { label: 'Cloud / Ambientes', data: 3, color: 'color-02' },
          { label: 'Dúvidas em Rotinas', data: 4, color: 'color-07' },
          { label: 'Erros Fatais / Logs', data: 3, color: 'color-08' }
        ];
      },
      error: (erro) => {
        console.error('Erro ao buscar dados da API. O json-server está rodando?', erro);
      }
    });
  }
}