import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-componente-filho',
  imports: [],
  templateUrl: './componente-filho.html',
  styleUrl: './componente-filho.css',
})
export class ComponenteFilho implements OnChanges {
  @Input() nome = '';
  @Output() mensagemEnviada = new EventEmitter<string>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['nome']) {
      console.log('Nome recebido pelo filho:', changes['nome'].currentValue);
    }
  }

  enviarMensagem(): void {
    this.mensagemEnviada.emit('Mensagem enviada do filho para o pai');
  }
}
