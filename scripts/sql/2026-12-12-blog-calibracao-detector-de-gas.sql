-- Post do blog: Calibração de detector de gás (12/12/2026)
insert into blog_posts (id, title, excerpt, category, author, date, read_time, image, content, faqs, active)
values (
'calibracao-de-detector-de-gas-bump-test-e-nr-33',
'Calibração de Detector de Gás: Bump Test e NR-33',
'Auto-zero, bump test, ajuste e calibração: o que cada um faz, com que frequência fazer e o que a NR-33 exige do detector de gás.',
'Segurança',
'Equipe BOROTEC',
'2026-12-12',
'7 min',
'https://gmzpbiybcxnvlhxswqhp.supabase.co/storage/v1/object/public/produtos/linhas/1794241992243-3laysr33dxz.webp',
$c$<p>Um detector de gás que liga e mostra números na tela não está, necessariamente, medindo certo. Com o tempo, os sensores perdem sensibilidade, e um equipamento sem verificação pode marcar 0 ppm de H2S numa atmosfera perigosa. Por isso existem quatro cuidados diferentes, que muita gente chama de "calibração" sem distinguir: <strong>auto-zero, teste de resposta (bump test), ajuste e calibração</strong>. Neste artigo você vai entender o que é cada um, com que frequência fazer e o que a <strong>NR-33</strong> exige para os detectores usados em espaço confinado.</p>

<h2>Resumo: os 4 cuidados com o detector de gás</h2>
<table><tbody>
<tr><th><p>Procedimento</p></th><th><p>Para que serve</p></th><th><p>Quando fazer</p></th><th><p>Quem faz</p></th></tr>
<tr><td><p>Auto-zero (ajuste de ar limpo)</p></td><td><p>Zera os sensores de tóxicos e inflamáveis e ajusta o O2 em 20,9%</p></td><td><p>Diariamente, antes das medições, em local de ar limpo</p></td><td><p>O próprio usuário</p></td></tr>
<tr><td><p>Teste de resposta (bump test)</p></td><td><p>Confirma que os sensores reagem ao gás e que os alarmes disparam</p></td><td><p>Diariamente, antes do uso</p></td><td><p>O usuário, com gás de teste</p></td></tr>
<tr><td><p>Ajuste</p></td><td><p>Corrige a leitura quando o equipamento sai do valor esperado</p></td><td><p>Quando o auto-zero ou o bump test falham</p></td><td><p>Trabalhador capacitado</p></td></tr>
<tr><td><p>Calibração</p></td><td><p>Compara a leitura com padrões rastreáveis e emite certificado</p></td><td><p>No intervalo do fabricante e do procedimento da empresa</p></td><td><p>Laboratório acreditado pelo Inmetro (exigência da NR-33)</p></td></tr>
</tbody></table>

<h2>Auto-zero: o ponto de partida</h2>
<p>O auto-zero, também chamado de ajuste de ar limpo, define a referência dos sensores. Em ar limpo, o detector deve indicar zero para monóxido de carbono (CO), sulfeto de hidrogênio (H2S) e gases inflamáveis (LEL), e 20,9% para oxigênio. Ele precisa ser feito em ambiente realmente limpo: se você zerar o equipamento perto de um motor ligado ou dentro da área contaminada, ele passa a considerar aquele gás como "normal" e deixa de alarmar.</p>

<h2>Bump test: o teste que salva vidas</h2>
<p>O <strong>bump test</strong> (teste de resposta) expõe rapidamente o detector a uma concentração conhecida de gás, acima do ponto de alarme. Se a leitura sobe e os alarmes sonoro, visual e vibratório disparam, o equipamento está pronto para uso. O teste não mede a precisão do sensor nem faz correções: ele só responde à pergunta "este detector vai me avisar?".</p>
<p>É o teste mais importante do dia a dia porque detecta os problemas que o usuário não vê: sensor envenenado por silicone ou vapores, filtro entupido, entrada de gás obstruída por poeira ou água, bomba de sucção com defeito e alarme mudo. Em detectores com bomba, como o <a href="/detector-de-gas/linha-multigas/detector-multigas-portatil/detector-multigas-portatil-bt319-com-bomba-de-succao-ate-8-gases/">BT-319</a> e o <a href="/detector-de-gas/linha-multigas/detector-multigas-portatil/detector-multigas-portatil-bt-a119-com-bomba-4-gases/">BT-A119</a>, o bump test também confirma que a mangueira e a sucção estão funcionando.</p>

<h2>Ajuste: quando o teste falha</h2>
<p>Se o auto-zero não estabiliza ou o bump test mostra uma leitura muito diferente do gás aplicado, o detector precisa de ajuste. O ajuste usa gás padrão para reposicionar a leitura do sensor. A NR-33 permite que ele seja feito pelo próprio trabalhador, desde que capacitado para isso. Se mesmo após o ajuste o sensor não responder, ele chegou ao fim da vida útil e precisa ser trocado.</p>

<h2>Calibração: o que a NR-33 exige</h2>
<p>A calibração é uma operação metrológica: o equipamento é comparado com padrões rastreáveis, e o resultado, com as incertezas de medição, fica registrado em um certificado. Para os equipamentos de avaliação atmosférica de espaço confinado, a <a href="/blog/nr-33-espaco-confinado-detector-de-gas/">NR-33</a> (redação da Portaria MTP nº 1.690/2022) é direta:</p>
<ul>
<li><strong>Item 33.5.15.5:</strong> o auto-zero e o teste de resposta, quando utilizados, devem ser feitos diariamente, antes do início das avaliações.</li>
<li><strong>Item 33.5.15.5.1:</strong> se o auto-zero ou o teste de resposta falharem, o equipamento deve ser ajustado pelo trabalhador capacitado.</li>
<li><strong>Item 33.5.15.6:</strong> a calibração deve ser realizada por laboratório de calibração acreditado pelo Inmetro.</li>
</ul>
<p>A norma não fixa um prazo entre calibrações. O intervalo vem do manual do fabricante e do procedimento de segurança da empresa, e é comum que ele seja reduzido quando o equipamento trabalha em ambientes agressivos ou sofre quedas. Guarde os certificados: eles são cobrados em auditorias e fiscalizações.</p>
<p>A mesma norma lista o que o detector precisa ter (item 33.5.15.4): leitura instantânea, ser intrinsecamente seguro, ter proteção contra interferência de radiofrequência, alarmes sonoro, visual e vibratório simultâneos, grau de proteção contra poeira e água adequado e manual em português.</p>

<h2>E os detectores fixos?</h2>
<p>Detectores fixos, como o <a href="/detector-de-gas/linha-fixa/detector-de-gas-fixo/detector-de-gas-fixo-bt-s400-ate-4-gases/">BT-S400</a> e o <a href="/detector-de-gas/linha-fixa/detector-de-gas-fixo/detector-de-gas-fixo-bts100-para-gases-inflamaveis-e-toxico/">BT-S100</a>, também precisam de teste de resposta e calibração periódicos, conforme o manual e o projeto do sistema de detecção. Como eles costumam acionar exaustores, válvulas e alarmes, o teste deve verificar a cadeia completa: o sensor, a saída para a central ou CLP e o acionamento final. Modelos com acesso difícil, em dutos ou forros, podem usar versões split com sonda separada, como o <a href="/detector-de-gas/linha-fixa/detector-de-gas-fixo/detector-de-gas-fixo-split-bt-s400h-sonda-ate-10m/">BT-S400H</a>, que facilitam a aplicação do gás de teste.</p>

<h2>7 sinais de que o detector precisa de atenção</h2>
<ol>
<li>O bump test falhou ou a leitura ficou bem abaixo do gás aplicado.</li>
<li>O auto-zero não estabiliza ou o O2 não chega a 20,9% em ar limpo.</li>
<li>A leitura oscila sem motivo ou fica "presa" em um valor.</li>
<li>O detector caiu, molhou ou foi exposto a uma concentração muito alta de gás.</li>
<li>O equipamento passou por ambiente com silicone, solventes ou vapores que envenenam sensores catalíticos.</li>
<li>A data da última calibração já passou do intervalo previsto.</li>
<li>O próprio equipamento avisa que o sensor está no fim da vida útil.</li>
</ol>

<h2>Como facilitar a rotina</h2>
<ul>
<li><strong>Padronize os modelos.</strong> Ter a mesma família de detectores na equipe simplifica gás de teste, acessórios e treinamento.</li>
<li><strong>Registre tudo.</strong> Data do bump test, resultado, ajustes e certificados de calibração por número de série.</li>
<li><strong>Tenha reserva.</strong> Enquanto um detector está no laboratório, outro precisa estar disponível para a equipe não parar.</li>
<li><strong>Escolha o detector certo desde o início.</strong> Um monogás bem escolhido, como o <a href="/detector-de-gas/linha-monogas/detector-monogas-portatil/detector-monogas-portatil-bt-810-h2s-co-o2-ou-inflamaveis/">BT-810</a>, tem menos sensores para manter. Quando o risco envolve vários gases, um multigás como o <a href="/detector-de-gas/linha-multigas/detector-multigas-portatil/detector-multigas-portatil-bt-g90-4-gases-130-g/">BT-G90</a> concentra tudo em um equipamento. Veja o guia <a href="/blog/detector-de-gas-industrial-multigas-monogas-ou-fixo/">Multigás, Monogás ou Fixo?</a> para decidir.</li>
</ul>

<h2>Precisa de detector de gás para a sua equipe?</h2>
<p>A BOROTEC tem detectores <a href="/detector-de-gas/linha-multigas/detector-multigas-portatil/">multigás</a>, <a href="/detector-de-gas/linha-monogas/detector-monogas-portatil/">monogás</a> e <a href="/detector-de-gas/linha-fixa/detector-de-gas-fixo/">fixos</a> para espaço confinado, áreas classificadas e monitoramento contínuo. <a href="/contato">Fale com um especialista</a> para escolher o modelo e tirar dúvidas sobre gases, alarmes e manutenção.</p>$c$,
$j$[
{"q":"Qual a diferença entre bump test e calibração?","a":"O bump test (teste de resposta) só confirma que os sensores reagem ao gás e que os alarmes disparam; é feito pelo usuário, antes do uso. A calibração compara o equipamento com padrões rastreáveis, registra as incertezas e gera um certificado; pela NR-33, deve ser feita por laboratório acreditado pelo Inmetro."},
{"q":"Com que frequência fazer o bump test?","a":"Para equipamentos de avaliação de espaço confinado, a NR-33 (item 33.5.15.5) pede o auto-zero e o teste de resposta diariamente, antes do início das avaliações."},
{"q":"A NR-33 exige calibração no Inmetro?","a":"Sim. O item 33.5.15.6 da NR-33 determina que a calibração do equipamento de avaliação atmosférica seja feita por laboratório de calibração acreditado pelo Inmetro."},
{"q":"De quanto em quanto tempo calibrar o detector de gás?","a":"A NR-33 não define um prazo fixo. O intervalo segue o manual do fabricante e o procedimento de segurança da empresa, e deve ser menor quando o detector trabalha em ambiente agressivo, sofre quedas ou é exposto a altas concentrações de gás."},
{"q":"O que fazer quando o bump test falha?","a":"Não use o detector. Faça o ajuste com gás padrão, se você for capacitado para isso, e repita o teste. Se o sensor continuar sem responder, ele precisa ser substituído e o equipamento deve ir para manutenção e calibração."},
{"q":"Detector de gás fixo também precisa de calibração?","a":"Sim. Detectores fixos precisam de teste de resposta e calibração periódicos, conforme o manual e o projeto do sistema, verificando também a saída para a central ou CLP e o acionamento de alarmes e exaustores."}
]$j$::jsonb,
true)
on conflict (id) do nothing;

-- Link do guia de detector industrial para o novo post
update blog_posts
set content = content || '<p>Quer saber como manter o detector confiável? Leia <a href="/blog/calibracao-de-detector-de-gas-bump-test-e-nr-33/">Calibração de Detector de Gás: Bump Test e NR-33</a>.</p>', updated_at = now()
where id = 'detector-de-gas-industrial-multigas-monogas-ou-fixo' and content not like '%calibracao-de-detector-de-gas-bump-test-e-nr-33%';

-- Link do post de NR-33 para o novo post
update blog_posts
set content = content || '<p>Veja também: <a href="/blog/calibracao-de-detector-de-gas-bump-test-e-nr-33/">como fazer bump test e calibração do detector de gás conforme a NR-33</a>.</p>', updated_at = now()
where id = 'nr-33-espaco-confinado-detector-de-gas' and content not like '%calibracao-de-detector-de-gas-bump-test-e-nr-33%';
