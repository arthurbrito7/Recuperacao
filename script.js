// Máscara de telefone da seção CONTATO.
// A função recebe o valor digitado e deve devolver o valor já com a máscara.
function mascaraTelefone(valor) {
    // Remove tudo o que não for número
    valor = valor.replace(/\D/g, "");
    
    // Limita a 11 dígitos (DDD + 9 dígitos do celular)
    valor = valor.substring(0, 11);

    // Aplica a formatação conforme a quantidade de números
    if (valor.length > 10) {
        // Formato celular: (XX) XXXXX-XXXX
        valor = valor.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
    } else if (valor.length > 6) {
        // Formato telefone fixo ou digitando: (XX) XXXX-XXXX
        valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4})$/, "($1) $2-$3");
    } else if (valor.length > 2) {
        // Apenas DDD e início do número: (XX) XXXX
        valor = valor.replace(/^(\d{2})(\d{0,5})$/, "($1) $2");
    } else if (valor.length > 0) {
        // Apenas o DDD sendo digitado: (XX
        valor = valor.replace(/^(\d*)$/, "($1");
    }

    return valor;
}

// Faça o campo "telefone" (#telefone) usar esta máscara enquanto o usuário digita.
// Adicione aqui o código que liga o campo à função mascaraTelefone.
const campoTelefone = document.getElementById("telefone");

if (campoTelefone) {
    campoTelefone.addEventListener("input", function (evento) {
        evento.target.value = mascaraTelefone(evento.target.value);
    });
}
