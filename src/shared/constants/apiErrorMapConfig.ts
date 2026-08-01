export const ERROR_MAP: Record<number, string> = {
  // --- CLIENT ERRORS (4xx) ---
  400: "Requisição inválida. Verifique os dados enviados.",
  401: "Sessão expirada ou inválida. Por favor, faça login novamente.",
  402: "Pagamento necessário para acessar este recurso.",
  403: "Você não tem permissão para acessar esta página ou realizar esta ação.",
  404: "O recurso solicitado não foi encontrado.",
  405: "Método não permitido para esta rota.",
  408: "O servidor demorou muito para responder. Tente novamente.",
  409: "Conflito de dados. Este registro já pode existir ou foi alterado.",
  413: "O arquivo enviado é muito grande para o servidor.",
  415: "Tipo de mídia não suportado (ex: formato de imagem inválido).",
  422: "Erro de validação. Verifique os campos do formulário.",
  429: "Muitas solicitações em pouco tempo. Aguarde um momento.",

  // --- SERVER ERRORS (5xx) ---
  500: "Ocorreu um erro interno no servidor.",
  501: "Esta funcionalidade ainda não foi implementada no servidor.",
  502: "Falha de comunicação entre os servidores. Tente em instantes.",
  503: "O serviço está temporariamente indisponível para manutenção.",
  504: "O servidor de destino demorou a responder (Gateway Timeout).",

  // --- CUSTOM FALLBACKS ---
  0: "Erro de conexão. Verifique sua internet ou o status do servidor.",
};
