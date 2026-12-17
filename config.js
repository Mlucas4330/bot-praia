// Configuração da mensagem diária. Depois de alterar, faça um novo deploy no Netlify.
export default {
  // Nome exato do grupo OU o ID dele (ex.: "120363...@g.us"; veja com: npm run grupos)
  grupo: 'Praia 2027',
  dataViagem: '2027-01-02',

  // {{contagem}} = frase dos dias que faltam | {{llm}} = curiosidade do Gemini
  // {{sorteado}} = @menção de um integrante aleatório | {{data}} = data de hoje
  // A mensagem final é toda convertida para minúsculas.
  // Sem {{llm}} o Gemini não é chamado; sem {{sorteado}} ninguém é sorteado.
  mensagem: 'bom dia, pessoal ☀️\n\n{{contagem}}',

  prompt:
    'Conte uma curiosidade específica e pouco conhecida sobre a política brasileira, algo que a maioria das pessoas ' +
    'nunca ouviu falar, com um detalhe concreto (nome, ano, lugar ou número). ' +
    'Evite as curiosidades batidas e famosas, como o rinoceronte Cacareco, o Macaco Tião ou o Tiririca. ' +
    'Pode ser de qualquer época: Império, República Velha, Era Vargas, ditadura, redemocratização, Congresso, ' +
    'eleições, leis bizarras, bastidores de Brasília, políticos excêntricos. ' +
    'Escreva como uma mensagem num grupo de amigos: tudo em letras minúsculas, tom leve e informal, ' +
    'mas em português neutro, sem gírias nem expressões típicas de nenhuma região do Brasil ' +
    '(nada de "mano", "meu", "né", "tipo", "véi", "bah", "uai" e afins). ' +
    'No máximo 3 frases curtas, sem tomar partido e só com fatos dos quais você tem certeza. ' +
    'Nada de boatos, lendas, fofocas ou histórias não confirmadas: só fatos documentados e aceitos pelos historiadores. ' +
    'Responda apenas com a curiosidade, sem título, sem aspas e sem emojis.',

  // Modelos tentados em ordem: se um falhar ou demorar, passa para o próximo (todos têm camada gratuita).
  // Se todos falharem (ex.: Google sobrecarregado), espera e faz outra rodada, até o limite de tempo.
  modelos: [
    'gemini-3.5-flash',
    'gemini-3.8-flash',
    'gemini-3.7-flash',
    'gemini-3.6-flash',
    'gemini-3.5-flash-lite',
    'gemini-3.1-flash-lite',
    'gemma-4-31b-it',
  ],
  tempoLimiteSegundos: 40, // espera máxima por resposta de cada modelo
  pausaEntreRodadasSegundos: 60, // espera antes de tentar todos os modelos de novo
  tempoMaximoGeminiMinutos: 8, // depois disso desiste e manda o e-mail de falha
  historicoNoPrompt: 100, // quantas curiosidades anteriores vão no prompt para evitar repetição
  tentativas: 2, // tentativas por modelo quando o texto vem vazio ou repetido

  tentativasEnvio: 3, // tentativas de enviar no WhatsApp
  intervaloMinutos: 3, // espera entre tentativas de envio
  avisarSucesso: false, // true = também manda e-mail quando der certo
}
