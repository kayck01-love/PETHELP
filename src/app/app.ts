import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface PetOption {
  title: string;
  description: string;
  iconType: string;
  color: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('S.o.s Pets');
  
  options = signal<PetOption[]>([
    {
      title: 'Castração',
      description: 'Informações, campanhas e agendamentos para castração.',
      iconType: 'castracao',
      color: '#FF7300' // Neon Orange
    },
    {
      title: 'ONGs',
      description: 'Encontre e apoie organizações de proteção animal na sua região.',
      iconType: 'ongs',
      color: '#00F0FF' // Neon Cyan
    },
    {
      title: 'Cuidados',
      description: 'Dicas de higiene, banho, tosa e bem-estar geral do seu pet.',
      iconType: 'cuidados',
      color: '#FF00FF' // Neon Pink
    },
    {
      title: 'Emergências',
      description: 'Clínicas veterinárias 24h e contatos para situações urgentes.',
      iconType: 'emergencias',
      color: '#FF003C' // Neon Red
    },
    {
      title: 'Vacinação',
      description: 'Controle a carteira de vacinação e saiba das campanhas ativas.',
      iconType: 'vacinacao',
      color: '#00FF66' // Neon Green
    },
    {
      title: 'Alimentação',
      description: 'Dicas de rações, petiscos e dietas saudáveis e naturais.',
      iconType: 'alimentacao',
      color: '#FFE600' // Neon Yellow
    }
  ]);
}
