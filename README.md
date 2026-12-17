# Página de upsell

Projeto responsivo em HTML, CSS e JavaScript com Vite.

## Executar

```sh
npm install
npm run dev
```

Para gerar a versão de publicação: `npm run build`. Os arquivos compilados ficam em `dist/`.

## Configuração

Edite `src/offer.js` para alterar os textos, benefícios, preço em centavos, imagem e links.
O valor de R$ 19,90 e os textos são exemplos. A oferta inicia no modo demonstração.
Para disponibilizar a página a clientes reais, substitua todos os exemplos, configure os links HTTPS de checkout e de recusa, confirme o preço e altere `preview` para `false`.

A página não realiza cobranças nem confirma pagamentos. O processamento e a confirmação devem ocorrer no checkout/provedor autorizado. O botão de recusa leva à página configurada, sem pagamento.
