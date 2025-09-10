// Importando Módulos
//Linha 1: Importar o módulo 'os' (Operating System)
//Este módulo nos dá acesso a informações do sistema operacional
const os = require('os');

//Importar módulo 'process'
//Este módulo nos dá informações sobre o processo Node.js atual
const process = require('process');

// COLETANDO INFORMAÇÔES

//Descrobrir qual sistema operacional está rodando
//os.platform() retorna: 'win32' (Windows), 'Darwin' (Mac), 'linux' (Linux)
const sistemaOperacional = os.platform

//Converter o nome técnico para algo mais amigável
let nomeSistema;
if(sistemaOperacional === 'win32'){
    nomeSistema = 'Windows'
} else if(sistemaOperacional === 'darwin'){
    nomeSistema = 'macOS'
} else if (sistemaOperacional === 'linux') {
    nomeSistema = 'Linux'
} else {
    nomeSistema = 'Sistema desconhecido'
}

//Descobrir quanta memória RAM o computador tem
//os.totalmem() retorna em bytes, então dividimos por 1024³ para ter em GB
const memoriaBytes = os.totalmem();
const memoriaGB = (memoriaBytes / (1024 * 1024 * 1024)).toFixed(2);

//Descobrir quantos processadores (CPUs) existem    
//os.cpus() retorna array, então usamos .length para contar
const numeroCPUs = os.cpus().length;

//Calcular há quanto tempo o computador está ligado
//os.uptime() retorna em segundos, vamos converter para horas e minutos
const tempoLigadoSegundos = os.uptime();
const horas = Math.floor(tempoLigadoSegundos / 3600);
const minutos = Math.floor((tempoLigadoSegundos % 3600) / 60);

//Descobrir o nome do usuário logado
//os.userInfo().username nos dá o nome do usuário atual
const nomeUsuario = os.userInfo().username;

// EXIBE OS RESULTADOS

//Mostrar um cabeçalho bonito
console.log('🖥️ Sistema Operacional:', nomeSistema);
console.log('🧠 Memória RAM Total:', memoriaGB, 'GB');
console.log('⚡ Processadores (CPUs):', numeroCPUs);
console.log('⏰ Tempo Ligado:', horas, 'horas', minutos, 'minutos');
console.log('👤 Usuário:', nomeUsuario);

//Mensagem Final
console.log('\n ✅ Análise concluída com sucesso!')