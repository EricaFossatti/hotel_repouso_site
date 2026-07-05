// Busca as reservas no JSON Server e preenche a tabela ao carregar a página
(function () {
  'use strict';

  const API_URL = 'http://localhost:3000/reservas';

  const carregando = document.getElementById('carregando');
  const erroCarregamento = document.getElementById('erroCarregamento');
  const semReservas = document.getElementById('semReservas');
  const tabelaContainer = document.getElementById('tabelaContainer');
  const corpoTabela = document.getElementById('corpoTabela');

  function formatarData(dataISO) {
    if (!dataISO) return '-';
    const [ano, mes, dia] = dataISO.split('-');
    return `${dia}/${mes}/${ano}`;
  }

  function escapeHTML(texto) {
    const div = document.createElement('div');
    div.textContent = texto ?? '';
    return div.innerHTML;
  }

  function renderizarTabela(reservas) {
    corpoTabela.innerHTML = '';

    reservas.forEach(function (reserva) {
      const linha = document.createElement('tr');
      linha.innerHTML = `
        <td>${escapeHTML(reserva.nome)}</td>
        <td>${escapeHTML(reserva.email)}</td>
        <td>${formatarData(reserva.dataEntrada)}</td>
        <td>${formatarData(reserva.dataSaida)}</td>
        <td>${escapeHTML(reserva.adultos)}</td>
        <td>${escapeHTML(reserva.criancas)}</td>
        <td>${escapeHTML(reserva.observacoes) || '-'}</td>
      `;
      corpoTabela.appendChild(linha);
    });
  }

  fetch(API_URL)
    .then(function (response) {
      if (!response.ok) {
        throw new Error('Erro ao buscar reservas.');
      }
      return response.json();
    })
    .then(function (reservas) {
      carregando.classList.add('d-none');

      if (!reservas || reservas.length === 0) {
        semReservas.classList.remove('d-none');
        return;
      }

      renderizarTabela(reservas);
      tabelaContainer.classList.remove('d-none');
    })
    .catch(function (erro) {
      console.error(erro);
      carregando.classList.add('d-none');
      erroCarregamento.classList.remove('d-none');
    });
})();