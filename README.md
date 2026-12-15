# 💅 Beleza & Estilo — Landing Page & Agendamento Online

Landing page responsiva criada para um salão de beleza e estúdio de unhas, pensada para apresentar os serviços com clareza e facilitar o agendamento online pelo celular ou computador sem depender de troca de mensagens manual.

O projeto reúne **8 serviços integrados ao modal do Cal.com**, carrossel interativo com **Swiper.js**, animações suaves com **ScrollReveal**, informações de atendimento, mapa do Google Maps e botões de contato rápido.

---![alt text](image.png)

## ✨ O Que o Projeto Faz

- **Apresentação com vídeo de fundo:** abertura em tela cheia com vídeo em loop, imagem de apoio (`poster.webp`) caso a mídia demore a carregar e botão direto para a seção de serviços.
- **Catálogo interativo de 8 serviços:** cada card exibe tempo estimado, valor e descrição do procedimento, com botão **Agendar** que abre o calendário correspondente no Cal.com:
  1. **Manicure Tradicional** — `45 min • R$ 35,00` (cutilagem, corte, lixamento e esmaltação comum)
  2. **Pedicure Tradicional** — `45 min • R$ 40,00` (cuidados para os pés, lixamento leve e esmaltação comum)
  3. **Combo Pé e Mão** — `1h30 • R$ 70,00` (manicure e pedicure no mesmo atendimento)
  4. **Esmaltação em Gel** — `1h • R$ 65,00` (secagem em cabine LED para maior brilho e durabilidade)
  5. **Alongamento de Unhas** — `2h15 • R$ 140,00` (alongamento em gel ou fibra de vidro)
  6. **Manutenção Unhas** — `1h30 • R$ 95,00` (retoque, nivelamento e nova esmaltação)
  7. **Spa dos Pés** — `50 min • R$ 55,00` (esfoliação, hidratação profunda e massagem relaxante)
  8. **Blindagem de Unhas** — `1h • R$ 75,00` (camada de gel sobre a unha natural para evitar quebras)
- **Agendamento funcionando no carrossel em loop:** inclui tratamento via delegação de clique no JavaScript para que os botões de agendamento funcionem normalmente mesmo nos slides duplicados pelo loop do Swiper.
- **Localização, regras e contato rápido:** exibe endereço, horário de funcionamento, política de tolerância, formas de pagamento, mapa interativo do Google Maps, links para Instagram e WhatsApp e botão flutuante de agendamento.
- **Preparado para compartilhamento:** conta com meta tags de SEO, Open Graph e Twitter Cards para exibir título, descrição e capa ao enviar o link no WhatsApp ou redes sociais.

---

## 🛠️ Tecnologias e Integrações

### Front-end

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=000)

### Bibliotecas e Serviços Integrados

![Swiper](https://img.shields.io/badge/Swiper.js-6332F6?style=for-the-badge&logo=swiper&logoColor=white)
![ScrollReveal](https://img.shields.io/badge/ScrollReveal-181717?style=for-the-badge)
![Boxicons](https://img.shields.io/badge/Boxicons-0088CC?style=for-the-badge)
![Cal.com](https://img.shields.io/badge/Cal.com-111827?style=for-the-badge)
![Google Maps](https://img.shields.io/badge/Google%20Maps-4285F4?style=for-the-badge&logo=googlemaps&logoColor=white)

### Versionamento e Publicação

![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel)

---

## 📁 Estrutura de Pastas

```text
├── index.html          # Estrutura da página, serviços, contato e integração do Cal.com
├── script.js           # Carregamento de vídeo, menu mobile, Swiper, ScrollReveal e modal Cal.com
├── style.css           # Variáveis de cor e estilos base/layout
├── css/                # Arquivos de estilo modulares por seção e responsividade
│   ├── geral.css
│   ├── header.css
│   ├── hero.css
│   ├── section.css
│   ├── footer.css
│   └── responsive.css
└── assets/             # Mídias e ícones do projeto
    ├── icone/
    ├── img/
    └── video/
```
