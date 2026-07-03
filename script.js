// Validação e envio do formulário de reserva
(function () {
  'use strict';

  const form = document.getElementById('formReserva');
  const mensagemSucesso = document.getElementById('mensagemSucesso');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopPropagation();

    // Validação nativa do Bootstrap
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      mensagemSucesso.classList.add('d-none');
      return;
    }

    // Validação extra: data de saída não pode ser antes da entrada
    const dataEntrada = document.getElementById('dataEntrada').value;
    const dataSaida = document.getElementById('dataSaida').value;

    if (dataSaida < dataEntrada) {
      alert('A data de saída não pode ser anterior à data de entrada.');
      return;
    }

    // Simula envio (aqui poderia entrar uma chamada fetch para um back-end)
    mensagemSucesso.classList.remove('d-none');
    form.reset();
    form.classList.remove('was-validated');
  });
})();