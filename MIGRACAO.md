# Mudar o TRCF Vistorias para outra conta do GitHub

O app não tem nenhum endereço fixo no código: todos os caminhos são relativos (`./`), o banco local tem nome próprio (`trcf-vistorias`) e o cache do service worker usa só o prefixo `trcf-vistorias-`. Por isso o código funciona igual em qualquer conta ou domínio, sem alteração.

## Passos
1. Na conta nova, criar o repositório (ou transferir este em Settings → General → Transfer ownership).
2. Se for cópia: enviar todos os arquivos desta pasta para a branch `main` do repositório novo (incluindo `.nojekyll`).
3. Ligar o GitHub Pages: Settings → Pages → Deploy from a branch → `main` / `(root)`.
4. O endereço novo será `https://<conta-nova>.github.io/<repositorio>/`. Distribuir esse link para instalar o app de novo.

## O que NÃO migra sozinho: os dados nos celulares
O navegador guarda os dados (obras, vistorias, fotos) por endereço. Um endereço novo é um app novo para o celular, que começa vazio. Os dados do endereço antigo continuam no celular, mas só aparecem no app antigo.

Antes de trocar:
- Pedir aos usuários que concluam as vistorias pausadas e baixem os ZIPs que ainda precisam.
- Manter o endereço antigo no ar até todos terem feito isso. Depois, desligar o Pages da conta antiga.
- Se precisar levar os dados de um endereço para o outro, é preciso criar no app uma função de exportar e importar backup (ainda não existe).

## Se a transferência for do mesmo repositório
O GitHub redireciona o repositório antigo para o novo, mas **não** redireciona o site do GitHub Pages. O endereço do app muda, e vale o mesmo cuidado com os dados acima.
