document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // DADOS DOS FLASHCARDS (100 QUESTÕES DE INFORMÁTICA)
    // ----------------------------------------------------
    const flashcardsData = [
        // QUESTÕES BÁSICAS (1-30)
        { id: 1, pergunta: "Qual é a principal função da UCP (Unidade Central de Processamento)?", resposta: "A UCP, ou CPU, é o 'cérebro' do computador. Sua principal função é executar instruções de programas, realizando operações aritméticas, lógicas e de controle." },
        { id: 2, pergunta: "O que é um 'Byte' e como ele se relaciona com o 'Bit'?", resposta: "Um Byte é uma unidade de informação digital que geralmente é composta por 8 Bits. O Bit (Binary Digit) é a menor unidade de informação, representado por 0 ou 1." },
        { id: 3, pergunta: "Diferencie 'Hardware' de 'Software'.", resposta: "Hardware é a parte física do computador (placa-mãe, monitor, teclado). Software é a parte lógica (programas, sistemas operacionais, aplicativos)." },
        { id: 4, pergunta: "O que é um Sistema Operacional (SO)? Cite um exemplo.", resposta: "O SO é o software que gerencia os recursos do hardware e fornece serviços comuns para os programas de computador. Exemplos: Windows, Linux, macOS." },
        { id: 5, pergunta: "Qual a função do disco rígido (HD ou SSD)?", resposta: "É o principal dispositivo de armazenamento de dados persistente (não volátil) do computador, guardando o Sistema Operacional e os arquivos do usuário." },
        { id: 6, pergunta: "O que é Memória RAM e qual sua característica principal?", resposta: "Memória de Acesso Aleatório (RAM) é a memória principal do sistema, usada para armazenar dados temporariamente. É volátil, ou seja, perde os dados ao desligar o computador." },
        { id: 7, pergunta: "Qual o atalho padrão do Windows para 'Copiar' um item?", resposta: "CTRL + C." },
        { id: 8, pergunta: "Qual o atalho padrão do Windows para 'Colar' um item?", resposta: "CTRL + V." },
        { id: 9, pergunta: "O que é um periférico de entrada? Dê um exemplo.", resposta: "Dispositivo que envia dados para o computador. Exemplo: Teclado, mouse, scanner." },
        { id: 10, pergunta: "O que é um periférico de saída? Dê um exemplo.", resposta: "Dispositivo que recebe dados do computador. Exemplo: Monitor, impressora, caixa de som." },
        { id: 11, pergunta: "O que é um 'Firewall' na segurança da informação?", resposta: "Um Firewall é um sistema de segurança que monitora e controla o tráfego de rede (entrada e saída) com base em regras de segurança preestabelecidas." },
        { id: 12, pergunta: "O que significa a sigla URL?", resposta: "Uniform Resource Locator (Localizador Padrão de Recursos). É o endereço de um recurso na web." },
        { id: 13, pergunta: "O que é 'Phishing'?", resposta: "É uma técnica de engenharia social que tenta enganar o usuário para obter informações confidenciais (senhas, dados bancários) por meio de e-mails ou sites falsos." },
        { id: 14, pergunta: "No MS Word, qual a função do atalho CTRL + Z?", resposta: "Desfazer (Undo) a última ação." },
        { id: 15, pergunta: "No MS Excel, qual é o símbolo usado para iniciar uma fórmula?", resposta: "O símbolo de igual (=)." },
        { id: 16, pergunta: "O que é 'Cloud Computing' (Computação em Nuvem)?", resposta: "Entrega de serviços de computação (servidores, armazenamento, bancos de dados, software) pela internet ('nuvem') com pagamento por uso." },
        { id: 17, pergunta: "Diferencie os protocolos HTTP e HTTPS.", resposta: "HTTPS é o HTTP com uma camada extra de segurança (SSL/TLS), garantindo que a comunicação seja criptografada e segura." },
        { id: 18, pergunta: "O que é um 'Protocolo' em redes de computadores?", resposta: "Um conjunto de regras e procedimentos que define como os dados são formatados e transmitidos entre dispositivos em uma rede." },
        { id: 19, pergunta: "Qual a função do 'Modem'?", resposta: "Modulador-Demodulador. É um dispositivo que converte sinais digitais do computador em sinais analógicos (e vice-versa) para transmissão por linhas de comunicação (como cabo ou fibra)." },
        { id: 20, pergunta: "O que é um 'Vírus de Computador'?", resposta: "Um programa malicioso que se anexa a um arquivo ou programa legítimo e se replica, infectando outros arquivos e podendo causar danos ao sistema." },
        { id: 21, pergunta: "No Windows, qual a função da tecla de atalho F5?", resposta: "Atualizar (Refresh) o conteúdo da janela ou navegador atual." },
        { id: 22, pergunta: "Para que serve a 'Lixeira' do Sistema Operacional Windows?", resposta: "Área de armazenamento temporário para arquivos e pastas excluídos, permitindo sua recuperação antes da exclusão permanente." },
        { id: 23, pergunta: "Em um e-mail, qual a diferença entre 'CC' e 'CCO'?", resposta: "CC (Com Cópia) torna o endereço visível para todos. CCO (Com Cópia Oculta) oculta o endereço dos demais destinatários." },
        { id: 24, pergunta: "O que significa 'Backup'?", resposta: "É a cópia de segurança de dados em um local seguro, fora do ambiente de trabalho principal, para fins de recuperação em caso de perda ou desastre." },
        { id: 25, pergunta: "O que é um 'Navegador' (Browser)?", resposta: "Um software que permite acessar e interagir com páginas da Web, como Chrome, Firefox e Edge." },
        { id: 26, pergunta: "Qual o significado da sigla PDF?", resposta: "Portable Document Format (Formato de Documento Portátil), usado para apresentar documentos de forma independente de software, hardware ou SO." },
        { id: 27, pergunta: "O que é 'Resolução de Tela'?", resposta: "O número de pixels (pontos coloridos) que um monitor pode exibir horizontalmente e verticalmente (ex: 1920x1080)." },
        { id: 28, pergunta: "Qual a diferença entre Memória RAM e ROM?", resposta: "RAM é volátil e de leitura/escrita rápida. ROM (Read-Only Memory) é não volátil e geralmente só permite leitura (usada para o BIOS/Firmware inicial)." },
        { id: 29, pergunta: "O que é 'Compactação de Arquivos'? Cite uma extensão comum.", resposta: "É o processo de reduzir o tamanho de um ou mais arquivos para economizar espaço de armazenamento ou facilitar a transmissão. Extensões comuns: .ZIP, .RAR." },
        { id: 30, pergunta: "Em planilhas (Excel/Calc), o que são 'Referências Absolutas'?", resposta: "São referências de célula que permanecem fixas quando a fórmula é copiada para outras células, indicadas pelo cifrão ($) (Ex: $A$1)." },

        // QUESTÕES INTERMEDIÁRIAS (31-60)
        { id: 31, pergunta: "O que é 'Spoofing'?", resposta: "É a falsificação do endereço IP, endereço de e-mail ou nome de domínio para se passar por outra entidade confiável, geralmente para realizar um ataque." },
        { id: 32, pergunta: "Explique a função do protocolo 'SMTP'.", resposta: "Simple Mail Transfer Protocol (Protocolo Simples de Transferência de Correio). É o protocolo padrão para **envio** de e-mails." },
        { id: 33, pergunta: "O que é o 'endereço MAC' (Media Access Control)?", resposta: "É um identificador físico e único atribuído a cada placa de rede (NIC) de um dispositivo para comunicação em um segmento de rede." },
        { id: 34, pergunta: "Qual a principal desvantagem de uma rede 'Ponto a Ponto' (Peer-to-Peer - P2P)?", resposta: "Falta de segurança centralizada e dificuldade em gerenciar recursos, pois todos os computadores são clientes e servidores ao mesmo tempo." },
        { id: 35, pergunta: "O que é o 'BIOS' ou 'UEFI' em um computador?", resposta: "É o firmware que inicializa e testa os componentes de hardware do sistema quando o computador é ligado, antes de carregar o Sistema Operacional." },
        { id: 36, pergunta: "O que diferencia um 'Worm' de um 'Vírus'?", resposta: "Um Worm é capaz de se replicar e se espalhar por uma rede de forma autônoma (sem precisar se anexar a um arquivo), enquanto o Vírus necessita de um hospedeiro." },
        { id: 37, pergunta: "Em redes sem fio, o que significa a sigla 'SSID'?", resposta: "Service Set Identifier. É o nome que identifica uma rede Wi-Fi específica (o nome que aparece quando você procura por redes)." },
        { id: 38, pergunta: "Qual o objetivo da 'Criptografia' na segurança da informação?", resposta: "Tornar a informação ilegível para usuários não autorizados, transformando os dados em um código (texto cifrado) que só pode ser decifrado com uma chave." },
        { id: 39, pergunta: "O que é um 'Proxy'?", resposta: "É um servidor intermediário que atua como ponte entre um cliente e outro servidor, podendo ser usado para cache, filtragem de conteúdo ou anonimato." },
        { id: 40, pergunta: "Qual o protocolo usado para **acesso e recuperação** de e-mails, permitindo que as mensagens permaneçam no servidor?", resposta: "IMAP (Internet Message Access Protocol)." },
        { id: 41, pergunta: "O que é 'Hash' na segurança de dados?", resposta: "É uma função matemática que converte um bloco de dados em uma sequência de caracteres de tamanho fixo. É usado para verificar a integridade dos dados, pois qualquer alteração resulta em um hash diferente." },
        { id: 42, pergunta: "No MS Excel, qual é a função da fórmula `SE()`?", resposta: "Realiza um teste lógico e retorna um valor se for VERDADEIRO e outro valor se for FALSO." },
        { id: 43, pergunta: "O que são 'Cookies' de navegação?", resposta: "Pequenos arquivos de texto armazenados no computador do usuário pelo site visitado, usados para rastrear atividades e lembrar informações (login, preferências)." },
        { id: 44, pergunta: "O que é 'Domínio de Colisão' em redes?", resposta: "É um segmento de rede onde pacotes de dados podem 'colidir' uns com os outros, exigindo que o protocolo CSMA/CD seja usado para gerenciar o acesso (comum em hubs e redes Ethernet antigas)." },
        { id: 45, pergunta: "O que são 'Softwares Livres'?", resposta: "Softwares que garantem 4 liberdades essenciais aos usuários: executar, estudar, modificar e distribuir o programa." },
        { id: 46, pergunta: "Qual a função do 'Registrador' na arquitetura da CPU?", resposta: "É uma pequena e rapidíssima área de armazenamento interno da CPU, usada para guardar temporariamente dados e instruções que estão sendo processados." },
        { id: 47, pergunta: "No contexto do Linux, o que é o 'Kernel'?", resposta: "É o núcleo do sistema operacional, responsável por fazer a ponte entre o hardware e o software (gerenciando memória, processos e dispositivos)." },
        { id: 48, pergunta: "O que é 'DDoS' (Distributed Denial of Service)?", resposta: "Um ataque cibernético em que múltiplos sistemas de computador comprometidos inundam o tráfego de um alvo (servidor, site), tornando-o inacessível a usuários legítimos." },
        { id: 49, pergunta: "Explique o conceito de 'Virtualização'.", resposta: "Criação de uma versão virtual de algo (sistema operacional, servidor, recurso de armazenamento), permitindo que múltiplos ambientes funcionem de forma isolada em um único hardware físico." },
        { id: 50, pergunta: "Qual a diferença de taxa de transferência entre as portas USB 2.0 e USB 3.0?", resposta: "USB 2.0 (High Speed) alcança até 480 Mbps. USB 3.0 (SuperSpeed) alcança até 5 Gbps, sendo mais de 10 vezes mais rápida." },
        { id: 51, pergunta: "O que é 'Infraestrutura como Serviço (IaaS)' na Cloud Computing?", resposta: "É o fornecimento de recursos básicos de computação (servidores virtuais, armazenamento, redes) pela internet. O usuário gerencia o SO e os aplicativos." },
        { id: 52, pergunta: "No Word, qual a diferença entre 'Quebra de Página' e 'Quebra de Seção'?", resposta: "Quebra de Página avança o texto para a próxima página. Quebra de Seção permite aplicar diferentes formatações (margens, numeração de página, cabeçalhos) em diferentes partes do mesmo documento." },
        { id: 53, pergunta: "O que é 'Spam'?", resposta: "Mensagens eletrônicas não solicitadas, geralmente enviadas em massa para um grande número de destinatários, com fins comerciais ou maliciosos." },
        { id: 54, pergunta: "Qual a função do 'DNS' (Domain Name System)?", resposta: "Traduz nomes de domínio legíveis por humanos (ex: www.google.com) para endereços IP numéricos que os computadores usam para se comunicar (ex: 172.217.1.132)." },
        { id: 55, pergunta: "O que significa 'Latência' em redes?", resposta: "O atraso de tempo que um pacote de dados leva para viajar de um ponto a outro na rede." },
        { id: 56, pergunta: "Em Excel, o que é uma 'Função de Referência'?", resposta: "Funções que localizam e recuperam dados de células específicas ou intervalos na planilha. Exemplo: VLOOKUP (PROCV)." },
        { id: 57, pergunta: "Qual a principal função do 'DHCP' (Dynamic Host Configuration Protocol)?", resposta: "Atribuir endereços IP e outras configurações de rede automaticamente aos dispositivos conectados a uma rede." },
        { id: 58, pergunta: "O que é 'Adware'?", resposta: "Software que exibe anúncios indesejados (pop-ups ou banners) no computador do usuário, geralmente instalado sem seu conhecimento ou consentimento claro." },
        { id: 59, pergunta: "Em segurança, o que é a 'Autenticação de Dois Fatores (2FA)'?", resposta: "Método que exige duas formas distintas de verificação de identidade antes de conceder acesso (Ex: senha + código enviado por SMS)." },
        { id: 60, pergunta: "Qual a diferença entre a topologia de rede 'Estrela' e 'Anel'?", resposta: "Estrela: todos os dispositivos se conectam a um ponto central (hub/switch). Anel: cada dispositivo se conecta exatamente a outros dois, formando um círculo (dados circulam em uma direção)." },

        // QUESTÕES AVANÇADAS (61-100)
        { id: 61, pergunta: "O que é 'VPN' e para que serve em segurança?", resposta: "Virtual Private Network (Rede Privada Virtual). Cria uma conexão segura e criptografada (túnel) sobre uma rede pública (Internet), garantindo privacidade e acesso remoto seguro." },
        { id: 62, pergunta: "Qual a diferença fundamental entre IPv4 e IPv6?", resposta: "O IPv4 usa endereços de 32 bits, com limitação de ~4.3 bilhões de endereços. O IPv6 usa endereços de 128 bits, oferecendo um número praticamente ilimitado de endereços." },
        { id: 63, pergunta: "O que significa 'SaaS' (Software as a Service)? Cite um exemplo.", resposta: "Software como Serviço. É o fornecimento de um software completo pela internet, hospedado e gerenciado pelo provedor. Exemplo: Google Workspace, Microsoft 365." },
        { id: 64, pergunta: "Explique a função das 'Chaves Pública e Privada' na Criptografia Assimétrica.", resposta: "A Chave Pública pode ser compartilhada e é usada para **criptografar** dados ou **verificar assinaturas**. A Chave Privada é secreta e usada para **descriptografar** dados ou **criar assinaturas**." },
        { id: 65, pergunta: "Em banco de dados, o que é 'SQL Injection'?", resposta: "É uma vulnerabilidade de segurança que permite a um atacante inserir comandos SQL maliciosos em campos de entrada de dados para manipular ou roubar dados do banco de dados." },
        { id: 66, pergunta: "Diferencie 'LAN', 'MAN' e 'WAN'.", resposta: "LAN (Local): Pequena área (casa, escritório). MAN (Metropolitana): Área de uma cidade. WAN (Abrangente): Grande área geográfica (países, continentes)." },
        { id: 67, pergunta: "O que é o conceito de 'Big Data'?", resposta: "Conjunto de dados extremamente grandes e complexos que exigem ferramentas e métodos avançados para serem processados e analisados, sendo caracterizado pelos '3 Vs' (Volume, Velocidade, Variedade)." },
        { id: 68, pergunta: "O que é 'Ethical Hacking' (Hacking Ético)?", resposta: "É a prática de testar as vulnerabilidades de um sistema ou rede usando as mesmas ferramentas e métodos de um hacker mal-intencionado, mas de forma legal e autorizada, para corrigir as falhas de segurança." },
        { id: 69, pergunta: "Qual a função do protocolo 'ARP' (Address Resolution Protocol)?", resposta: "Mapear um endereço IP (Camada 3) para seu endereço MAC correspondente (Camada 2) dentro de uma rede local." },
        { id: 70, pergunta: "O que é 'RAID' e qual seu objetivo principal?", resposta: "Redundant Array of Independent Disks (Conjunto Redundante de Discos Independentes). Seu objetivo é aumentar o desempenho e/ou a tolerância a falhas (redundância) de um sistema de armazenamento." },
        { id: 71, pergunta: "O que é 'Cross-Site Scripting (XSS)'?", resposta: "É um tipo de ataque de injeção onde um atacante insere scripts maliciosos (código JavaScript) em um site confiável, que são executados no navegador dos usuários desavisados." },
        { id: 72, pergunta: "Em Sistemas Operacionais, o que é 'Multitarefa'?", resposta: "Capacidade do SO de executar simultaneamente (ou de forma intercalada, dando a impressão de simultaneidade) vários processos ou programas." },
        { id: 73, pergunta: "O que é 'Plataforma como Serviço (PaaS)' na Cloud Computing?", resposta: "Fornecimento de um ambiente completo para desenvolvimento, teste, entrega e gerenciamento de aplicações (SO, servidor web, banco de dados). O usuário foca apenas no código da aplicação." },
        { id: 74, pergunta: "O que é um 'Certificado Digital' e qual seu propósito?", resposta: "É um arquivo eletrônico que funciona como uma identidade digital, garantindo a autenticidade, integridade e validade jurídica de transações eletrônicas." },
        { id: 75, pergunta: "Descreva a finalidade de um 'Sniffer' (Farejador de Pacotes).", resposta: "É um software ou hardware usado para capturar e analisar o tráfego de dados que passa por uma rede, geralmente para fins de diagnóstico, monitoramento ou ataque." },
        { id: 76, pergunta: "O que é 'Independência de Dados' em SGBD?", resposta: "Capacidade de modificar o esquema de um banco de dados em um nível (físico ou lógico) sem exigir a alteração do esquema no nível imediatamente superior." },
        { id: 77, pergunta: "Explique a diferença entre 'Roteador' e 'Switch'.", resposta: "Roteador: Conecta redes diferentes (Ex: sua LAN à Internet). Trabalha na Camada 3 (IP). Switch: Conecta dispositivos dentro da mesma rede. Trabalha na Camada 2 (MAC)." },
        { id: 78, pergunta: "O que é a 'Chave Primária' em um Banco de Dados Relacional?", resposta: "É um campo (ou conjunto de campos) que identifica de forma única cada registro (linha) em uma tabela, garantindo a integridade da entidade." },
        { id: 79, pergunta: "Qual o protocolo de tempo usado para sincronizar os relógios dos computadores em uma rede?", resposta: "NTP (Network Time Protocol)." },
        { id: 80, pergunta: "O que são 'Vulnerabilidades Zero-Day'?", resposta: "São falhas de segurança de software que são desconhecidas do fornecedor (desenvolvedor) e, portanto, ainda não possuem correções (patches) disponíveis." },
        { id: 81, pergunta: "Explique o conceito de 'Trojans (Cavalos de Troia)'.", resposta: "Malwares que se disfarçam de programas legítimos ou úteis para enganar o usuário, mas que contêm funcionalidades maliciosas ocultas (como abrir portas de acesso)." },
        { id: 82, pergunta: "Em Linux, qual comando é usado para listar o conteúdo de um diretório?", resposta: "O comando `ls`." },
        { id: 83, pergunta: "O que é 'Failover' em sistemas de alta disponibilidade?", resposta: "É o processo de transferência automática e imediata para um sistema de backup (servidor, rede) quando o sistema principal falha, garantindo a continuidade do serviço." },
        { id: 84, pergunta: "Qual é a Camada 4 do Modelo OSI e qual sua principal responsabilidade?", resposta: "Camada de Transporte. É responsável pela comunicação fim-a-fim e pela segmentação, sequenciamento e controle de erros dos dados (protocolos TCP e UDP)." },
        { id: 85, pergunta: "O que é 'Sistemas de Detecção de Intrusão (IDS)'?", resposta: "Dispositivo ou software que monitora o tráfego de rede ou o sistema em busca de atividades maliciosas ou violações de política de segurança, alertando sobre a ocorrência." },
        { id: 86, pergunta: "Qual a função da fórmula `SOMASE()` no MS Excel?", resposta: "Soma os valores de um intervalo que atendem a um critério específico (condição)." },
        { id: 87, pergunta: "Diferencie 'Auditoria de Segurança' de 'Teste de Penetração (Pentest)'.", resposta: "Auditoria: Revisão sistemática de políticas, configurações e documentação. Pentest: Simulação prática de um ataque cibernético para encontrar e explorar vulnerabilidades." },
        { id: 88, pergunta: "O que é 'Busca Binária' em algoritmos?", resposta: "Um algoritmo de busca eficiente para encontrar um item em uma lista **ordenada**, dividindo repetidamente pela metade a porção da lista que pode conter o item." },
        { id: 89, pergunta: "No contexto de SO, o que é um 'Deadlock'?", resposta: "Situação em que dois ou mais processos ficam bloqueados indefinidamente, aguardando que o outro libere um recurso que está sendo mantido." },
        { id: 90, pergunta: "Qual a função do 'Gateway' em uma rede?", resposta: "Um nó de rede que serve como ponto de entrada ou saída para outra rede, geralmente diferente, atuando como um 'portão' entre redes." },
        { id: 91, pergunta: "O que é 'SAN' (Storage Area Network)?", resposta: "Uma rede dedicada e de alta velocidade que fornece acesso a blocos de armazenamento compartilhado para servidores, otimizada para o tráfego de dados de armazenamento." },
        { id: 92, pergunta: "Em termos de criptografia, o que é 'Salt'?", resposta: "São dados aleatórios adicionados a uma senha antes que ela seja 'hasheada'. Isso torna hashes de senhas idênticas únicas, protegendo contra ataques de tabela arco-íris (rainbow tables)." },
        { id: 93, pergunta: "O que é 'Port Scanning'?", resposta: "Técnica usada para determinar quais portas de comunicação em um servidor estão abertas ou em escuta, o que pode indicar serviços em execução e potenciais vulnerabilidades." },
        { id: 94, pergunta: "Qual a finalidade do 'Modelo Cascata' no desenvolvimento de software?", resposta: "É um modelo de ciclo de vida linear e sequencial, onde o projeto flui por fases (requisitos, design, implementação, teste) sem retorno fácil a fases anteriores." },
        { id: 95, pergunta: "O que é a 'Lei de Moore'?", resposta: "Observação (não lei física) feita por Gordon Moore de que o número de transistores em um microchip dobraria a cada dois anos, resultando em aumento de poder e redução de custo." },
        { id: 96, pergunta: "Qual o protocolo de rede usado para **gerenciamento e monitoramento** de dispositivos (roteadores, servidores)?", resposta: "SNMP (Simple Network Management Protocol)." },
        { id: 97, pergunta: "O que é 'Integridade' na tríade CID (Segurança da Informação)?", resposta: "Garantia de que a informação é exata, completa e não foi alterada, destruída ou acessada de forma não autorizada." },
        { id: 98, pergunta: "Em Linux, qual comando é usado para alterar permissões de arquivos (dono, grupo, outros)?", resposta: "O comando `chmod` (change mode)." },
        { id: 99, pergunta: "O que significa 'API'?", resposta: "Application Programming Interface (Interface de Programação de Aplicações). Conjunto de definições e protocolos para construir e integrar software de aplicações." },
        { id: 100, pergunta: "O que é um 'Container' (ex: Docker) em TI?", resposta: "É uma unidade padronizada de software que empacota código e todas as suas dependências (bibliotecas, configurações) para que o aplicativo seja executado de forma rápida e confiável em qualquer ambiente de computação." }
    ];

    // ----------------------------------------------------
    // LÓGICA DO SITE (FUNÇÕES SEQUENCIAIS)
    // ----------------------------------------------------
    let acertos = 0;
    let erros = 0;
    let currentCardIndex = 0; // Índice da questão atual (0 a 99)
    const container = document.getElementById('flashcard-container');
    const nextBtn = document.getElementById('next-card-btn');
    const acertosElement = document.getElementById('acertos');
    const errosElement = document.getElementById('erros');
    const currentCardNumberElement = document.getElementById('current-card-number');

    // Função para renderizar o cartão atual
    function renderCurrentCard() {
        if (currentCardIndex >= flashcardsData.length) {
            container.innerHTML = `<div class="card-face card-pergunta" style="height: 100%;">FIM! Você completou todas as ${flashcardsData.length} questões. Parabéns!</div>`;
            nextBtn.style.display = 'none';
            return;
        }

        const cardData = flashcardsData[currentCardIndex];

        // CORREÇÃO AQUI: Garante que as chamadas de função no HTML são limpas e corretas.
        container.innerHTML = `
            <div class="flashcard" id="card-${cardData.id}">
                <div class="card-face card-pergunta" onclick="window.flipCard()">
                    ${cardData.pergunta}
                </div>
                <div class="card-face card-resposta">
                    <p>Resposta:</p>
                    <div class="resposta-texto">${cardData.resposta}</div>
                    <div class="feedback-buttons">
                        <button class="btn-acerto" onclick="window.recordAnswer('correct', event)">Acertei!</button>
                        <button class="btn-erro" onclick="window.recordAnswer('incorrect', event)">Errei</button>
                    </div>
                </div>
            </div>
        `;

        updateCounter();
    }

    // Função para virar o cartão (agora globalmente acessível)
    window.flipCard = function() {
        const flashcardElement = container.querySelector('.flashcard');
        // Adicionamos uma verificação extra. Se o elemento não for encontrado, encerra.
        if (!flashcardElement) return;

        // Só vira se ainda não foi respondido
        if (!flashcardElement.classList.contains('answered')) {
            flashcardElement.classList.toggle('flipped');
        }
    }

    // Função para registrar a resposta (agora globalmente acessível)
    window.recordAnswer = function(type, event) {
        event.stopPropagation(); // Previne que o clique no botão vire o cartão de volta
        
        const flashcard = container.querySelector('.flashcard');
        if (!flashcard) return; // Verificação extra

        if (flashcard.classList.contains('answered')) return; // Já respondido

        flashcard.classList.add('answered');
        flashcard.classList.add(type === 'correct' ? 'correct' : 'incorrect');

        if (type === 'correct') {
            acertos++;
        } else {
            erros++;
        }

        updateCounter();
        nextBtn.style.display = 'block'; // Mostra o botão "Próximo Card"
    }

    // Função para avançar para o próximo cartão
    window.nextCard = function() {
        currentCardIndex++;
        nextBtn.style.display = 'none'; // Esconde o botão novamente
        renderCurrentCard();
    }

    // Função para atualizar o contador
    function updateCounter() {
        acertosElement.textContent = acertos;
        errosElement.textContent = erros;
        currentCardNumberElement.textContent = Math.min(currentCardIndex + 1, flashcardsData.length);
    }

    // ----------------------------------------------------
    // INICIALIZAÇÃO
    // ----------------------------------------------------
    renderCurrentCard();
});