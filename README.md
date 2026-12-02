# 🖥️ PCPulse

Monitor de hardware em tempo real: veja o desempenho do seu PC no navegador, ao vivo, com alertas e diagnósticos em linguagem simples.

> 🚧 **Projeto em desenvolvimento**

## 🤔 O problema

Quem joga, edita vídeo ou montou um PC quer saber se a máquina está esquentando demais, se há gargalo e qual peça está limitando o desempenho. Os programas de monitoramento atuais mostram muitos números técnicos e pouca explicação.

## 💡 A solução

O PCPulse lê o hardware do computador e envia as métricas em tempo real para um dashboard web, explicando o que está acontecendo:

> "Durante o jogo, sua CPU ficou em 100% e a placa de vídeo em 45%. O processador está limitando seu desempenho."

## ⚙️ Como funciona

```
  SEU PC                     SERVIDOR                    NAVEGADOR
┌──────────┐   WebSocket   ┌──────────┐   WebSocket   ┌──────────┐
│  agent   │ ────────────► │ backend  │ ────────────► │ frontend │
│ lê o     │  a cada 2s    │ recebe e │   ao vivo     │ gráficos │
│ hardware │               │ salva    │               │ e alertas│
└──────────┘               └──────────┘               └──────────┘
```

| Parte | Função |
|---|---|
| **agent** | Roda na máquina monitorada, lê o hardware e envia as métricas |
| **backend** | Recebe os dados, salva o histórico e repassa ao dashboard |
| **frontend** | Dashboard web com gráficos e alertas em tempo real |

## ✨ Funcionalidades planejadas

- [ ] Detecção do hardware (CPU, placa-mãe, RAM, GPU, discos)
- [ ] Uso de CPU e RAM em tempo real
- [ ] Comunicação em tempo real via WebSockets
- [ ] Dashboard com gráficos ao vivo
- [ ] Alertas de temperatura e uso elevado
- [ ] Histórico de desempenho
- [ ] Diagnóstico de gargalos
- [ ] Suporte a vários PCs por conta
- [ ] Integração com o ShopMind para sugerir upgrades compatíveis

## 🛠️ Tecnologias


### Agent
| Tecnologia | Uso |
|---|---|
| [Node.js](https://nodejs.org/) | Ambiente de execução |
| [systeminformation](https://systeminformation.io/) | Leitura de hardware e métricas de uso |
| [Socket.io Client](https://socket.io/) | Envio das métricas em tempo real |

### Backend
| Tecnologia | Uso |
|---|---|
| [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/) | Servidor e API REST |
| [Socket.io](https://socket.io/) | Comunicação em tempo real com o agent e o dashboard |
| [PostgreSQL](https://www.postgresql.org/) | Banco de dados (usuários, máquinas e histórico) |
| [pg](https://node-postgres.com/) | Conexão com o PostgreSQL |
| bcrypt + JWT | Autenticação segura |
| dotenv | Variáveis de ambiente |

### Frontend
| Tecnologia | Uso |
|---|---|
| [React](https://react.dev/) + [Vite](https://vitejs.dev/) | Interface do dashboard |
| [Socket.io Client](https://socket.io/) | Recebimento das métricas ao vivo |
| [Recharts](https://recharts.org/) | Gráficos em tempo real |
| [React Router](https://reactrouter.com/) | Navegação entre páginas |

### Infraestrutura
| Tecnologia | Uso |
|---|---|
| [Docker](https://www.docker.com/) | Banco de dados e ambiente de desenvolvimento |
| Git + GitHub | Versionamento, issues e pull requests |
| Render · Vercel · Neon | Deploy do backend, do frontend e do banco |

## 📁 Estrutura

```
pcpulse/
├── agent/      # coleta de dados na máquina
├── backend/    # servidor e banco de dados
└── frontend/   # dashboard web
```

## 👤 Autor

**Lucas Emanoel**: [GitHub](https://github.com/LucasEmanoel0)