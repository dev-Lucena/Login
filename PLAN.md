# Plano de Melhorias — Login VLS 2025

## 1. Banner Visual "Ambiente de Demonstração"
- Adicionar um banner fixo no topo da página com fundo amarelo/aviso
- Texto: "🔒 Ambiente de Demonstração — Este login não é seguro. Não use senhas reais."
- Fechável com botão X

## 2. Corrigir Links Quebrados
- `#` → remover ou placeholder sem ação (via `href="javascript:void(0)"` ou `href="#"` com `return false`)

## 3. Auto-hide da Senha (3 segundos)
- Após mostrar a senha, um `setTimeout` de 3s reverter para `password`

## 4. Melhorar CSP
- Manter `'unsafe-inline'` para estilos (necessário pelo blur e Google Fonts)
- Adicionar `form-action 'none'` para impedir envio acidental

## 5. Adicionar robots.txt
- Bloquear indexação por completo

## 6. CSS para o banner
- Estilos para o banner de demonstração e botão de fechar

## Arquivos a serem editados:
- `index.html` — banner, links, CSP, meta tags
- `styles.css` — estilos do banner
- `scripts.js` — auto-hide senha, lógica do banner

