$(document).ready(function () {
  $('#form-tarefa').submit(function (e) {
    e.preventDefault();

    const tarefaTexto = $('#tarefa-nome').val().trim();

    if (tarefaTexto !== '') {
      $('#lista-tarefas').append(`<li>${tarefaTexto}</li>`);
      $('#tarefa-nome').val('');
    }
  });

  $('#lista-tarefas').on('click', 'li', function () {
    $(this).toggleClass('concluida');
  });
});
