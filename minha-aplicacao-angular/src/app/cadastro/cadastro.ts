import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class Cadastro {
  mensagem = '';

  formulario = new FormGroup({
    nome: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    senha: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  enviarFormulario(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    console.log('Dados de cadastro enviados:', this.formulario.value);
    this.mensagem = 'Cadastro realizado com sucesso!';
    this.formulario.reset();
  }

  get nome() {
    return this.formulario.controls.nome;
  }

  get email() {
    return this.formulario.controls.email;
  }

  get senha() {
    return this.formulario.controls.senha;
  }
}
