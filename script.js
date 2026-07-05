// Validação e envio do formulário de reserva
(function () {
  'use strict';

  // Endereço do JSON Server (rodando localmente)
  const API_URL = 'http://localhost:3000/reservas';

  const form = document.getElementById('formReserva');
  const mensagemSucesso = document.getElementById('mensagemSucesso');
  const mensagemErro = document.getElementById('mensagemErro');
  const botaoEnviar = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopPropagation();

    mensagemSucesso.classList.add('d-none');
    mensagemErro.classList.add('d-none');

    // Validação nativa do Bootstrap
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    // Validação extra: data de saída não pode ser antes da entrada
    const dataEntrada = document.getElementById('dataEntrada').value;
    const dataSaida = document.getElementById('dataSaida').value;

    if (dataSaida < dataEntrada) {
      alert('A data de saída não pode ser anterior à data de entrada.');
      return;
    }

    // Monta o objeto com os dados da reserva
    const reserva = {
      nome: document.getElementById('nome').value,
      email: document.getElementById('email').value,
      dataEntrada: dataEntrada,
      dataSaida: dataSaida,
      observacoes: document.getElementById('observacoes').value,
      adultos: Number(document.getElementById('adultos').value),
      criancas: Number(document.getElementById('criancas').value),
      dataSolicitacao: new Date().toISOString()
    };

    botaoEnviar.disabled = true;
    botaoEnviar.textContent = 'Enviando...';

    // Envia via AJAX (fetch) para o JSON Server
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reserva)
    })
      .then(function (response) {
        if (!response.ok) {
          throw new Error('Falha ao enviar a reserva.');
        }
        return response.json();
      })
      .then(function () {
        mensagemSucesso.classList.remove('d-none');
        form.reset();
        form.classList.remove('was-validated');
      })
      .catch(function (erro) {
        console.error(erro);
        mensagemErro.classList.remove('d-none');
      })
      .finally(function () {
        botaoEnviar.disabled = false;
        botaoEnviar.textContent = 'Enviar';
      });
  });
})();