import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { Usuario, UsuarioApi } from '../services/usuario';

registerLocaleData(localePt, 'pt-BR');

interface UsuarioExercicio {
  id: number;
  nome: string;
  email: string;
  salario: number;
}

@Component({
  selector: 'app-painel-adm',
  imports: [CommonModule],
  templateUrl: './painel-adm.html',
  styleUrl: './painel-adm.css',
})
export class PainelAdm implements OnInit {
  private readonly usuarioService = inject(Usuario);

  usuariosExercicio: UsuarioExercicio[] = [
    { id: 1, nome: 'Alice', email: 'alice@example.com', salario: 5000 },
    { id: 2, nome: 'Bob', email: 'bob@example.com', salario: 2000 },
    { id: 3, nome: 'Charlie', email: 'charlie@example.com', salario: 9000 },
  ];

  usuarios: UsuarioApi[] = [];
  carregandoUsuarios = true;
  erroUsuarios = false;

  ngOnInit(): void {
    this.usuarioService.listarUsuarios().subscribe({
      next: (usuarios) => {
        this.usuarios = usuarios;
        this.carregandoUsuarios = false;
      },
      error: (erro) => {
        console.error('Erro ao buscar usuários:', erro);
        this.erroUsuarios = true;
        this.carregandoUsuarios = false;
      },
    });
  }
}
