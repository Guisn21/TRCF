# TRCF Vistorias — v1.0.1

App web instalável (PWA) para registrar vistorias de obras no celular (Android e iPhone). Derivado do Vistor.IA Generator. Funciona sem internet e sem IA. Tudo fica no aparelho até o usuário baixar o ZIP.

## Diferenças em relação ao Vistor.IA
- Nome e ícone próprios (logo TRC&F).
- "Operação" virou **Obra**: Cadastrar obra, Selecionar obra existente, Dono da Obra (antes Tomador), Código da Obra (antes Número da operação, agora texto livre), campo novo **Empreiteiro** (opcional) e botão **Salvar**.
- Relatório DOCX no modelo do Gui: Código da Obra, Dono da Obra, Empreiteiro, Empreendimento, Vistoria e Data no topo; tabela "Registos fotográficos" com Código, Registo (a foto dentro da célula), Observação, Horário, Coordenadas e Direção.
- Paleta própria: grafite do logo como cor principal, laranja só como destaque.
- Sem gravação de áudio: cada foto tem só observação escrita. A tela da foto tem duas áreas: Ampliar (metade de cima) e Observação (metade de baixo).
- Banco local (`trcf-vistorias`) e cache do service worker (`trcf-vistorias-*`) com nomes próprios; o service worker só lê e apaga os próprios caches. Nada aqui interfere em outro app do mesmo domínio.
- Para mudar de conta do GitHub, ver [MIGRACAO.md](MIGRACAO.md).

## Fluxo
- Tela principal: **Cadastrar obra** (dono da obra, código da obra, empreiteiro, empreendimento) ou **Selecionar obra existente** (busca pelos 3 campos; lixeira para excluir).
- Obra: **Iniciar vistoria** (abre a câmera do app; data = hoje), lápis para editar a obra, **Continuar vistoria pausada**, **Consultar vistorias**.
- Fotos: INICIAR VISTORIA e PRÓXIMA FOTO abrem a câmera do app (com bússola). A grade mostra as fotos; tocar numa miniatura abre a foto para observação ou descarte. Alternativa: USAR CÂMERA DO CELULAR.
- Concluir não gera o ZIP. O ZIP ("CodigoDaObra-v01-ddmmaaaa-Identificacao.zip") sai pelo botão Gerar ZIP, com as fotos ("pic-ddmmaaaa-hhmmss.jpeg", GPS e direção no EXIF), o relatório .DOCX e um mapa .kml (Google Earth).
- Numeração: obra → V01… → V01-F001…

## Colocar no ar
GitHub Pages pela branch main (https obrigatório para câmera e GPS). Para instalar: no iPhone, Safari → Compartilhar → Adicionar à Tela de Início; no Android, Chrome → ⋮ → Instalar app.

## Atualizações
Ao publicar uma nova versão, altere `CACHE` em `sw.js` e `APP_VERSION` em `app.js`.

## Bibliotecas incluídas (offline)
piexifjs 1.0.6 (MIT), JSZip 3.10 (MIT/GPLv3), docx 9.12 (MIT).
