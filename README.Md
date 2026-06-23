William Alves

Técnico Júnior em Desenvolvimento Mobile

www.linkedin.com/in/williamalvessouza/

# 📱 Hub Mobile - Aplicativo de Exploração Territorial e Gestão de Ingressos

Este é um aplicativo móvel moderno e responsivo desenvolvido em **React Native**, focado na experiência do usuário para exploração de territórios/setores, consulta de informações institucionais, localização e aquisição de ingressos. 

O projeto implementa uma arquitetura de navegação robusta baseada em pilhas (*Stack Navigation*), separação modular de telas e uma identidade visual elegante, sendo ideal para cenários de turismo, eventos esportivos, feiras tecnológicas ou guias de grandes complexos.

---

## 🌟 Diferenciais e Arquitetura Técnica

* **Navegação Nativa e Performática:** Utilização do `@react-navigation/native-stack`, que aproveita os componentes nativos de navegação do Android e iOS, garantindo transições suaves, fluidas e com baixo consumo de memória.
* **Consistência Visual (Theming):** Centralização e padronização da identidade visual do app direto nas propriedades do Navigator (`screenOptions`), aplicando alinhamento centralizado de títulos e uma paleta de cores corporativa baseada no tom verde escuro (`#2D6A4F`).
* **Estrutura Modular de Territórios:** O aplicativo conta com uma divisão inteligente de 6 zonas/territórios independentes (`Territorio1` a `Territorio6`). Essa abordagem facilita a escalabilidade do código e a manutenção isolada de cada setor do mapa.
* **Fluxo de Usuário Completo (End-to-End):** Abrange toda a jornada do cliente, desde a tela inicial de boas-vindas, passando pelo fluxo de autenticação completa (Login/Cadastro), área de perfil personalizada (`MinhaConta`), até os módulos utilitários (`ComoChegar` e `Ingressos`).

---

## 🚀 Funcionalidades Principais

1. **🔐 Autenticação de Usuários:** Módulos dedicados para `Login` e `Cadastro`, preparados para integração com APIs de autenticação ou armazenamento local seguro.
2. **🗺️ Exploração Multizona:** Telas customizadas para 6 territórios distintos, permitindo exibir dados específicos, imagens, mapas ou cronogramas de cada setor separadamente.
3. **🎟️ Bilheteria / Ingressos:** Interface voltada para a consulta, seleção ou exibição de ingressos e vouchers do usuário.
4. **📍 Guia de Acesso (Como Chegar):** Integração com mapas ou instruções detalhadas de rotas para auxiliar a chegada do usuário ao local do evento/espaço.
5. **👤 Minha Conta:** Área restrita para gerenciamento de dados cadastrais, preferências e segurança do perfil do utilizador.

---

## 📂 Organização das Telas (Arquitetura)

O roteamento do aplicativo está centralizado na raiz e estruturado da seguinte forma:

* **Fluxo Inicial e Menu:**
  * `Menu`: Painel principal / Dashboard de navegação do aplicativo.
  * `Sobre`: Informações institucionais e detalhes sobre o projeto/evento.
* **Fluxo de Autenticação:**
  * `Login`: Tela de acesso para usuários cadastrados.
  * `Cadastro`: Criação de novas contas no sistema.
* **Fluxo de Serviços:**
  * `ComoChegar`: Roteamento, mapas e utilitários de localização.
  * `Ingressos`: Gerenciamento e compra de entradas.
  * `MinhaConta`: Painel de controle do perfil do usuário.
* **Módulos de Territórios (Zonas de Exploração):**
  * `Territorio1` a `Territorio6`: Visualizações modulares e específicas para cada uma das seis áreas mapeadas no ecossistema do app.

---

## 🛠️ Tecnologias e Dependências

* **Framework Principal:** React Native (Expo ou Bare Workflow)
* **Linguagem:** JavaScript (ES6+) / React Hooks
* **Gerenciamento de Rotas:** * `@react-navigation/native` (Core de navegação)
  * `@react-navigation/native-stack` (Navegação em pilha nativa)
* **Ícones e Estilização:** `react-native-screens` e `react-native-safe-area-context` (Garantia de layout seguro para telas com notch/câmera frontal).

---

## ⚙️ Instalação e Configuração

### Pré-requisitos
Certifique-se de ter o ambiente de desenvolvimento React Native configurado na sua máquina (Node.js, JDK, Android Studio ou Xcode) ou utilize o **Expo CLI**.

### Passo a Passo

1. **Clonar o Repositório:**
   ```bash
   git clone [https://github.com/WillAlves11/NOME-DESTE-REPOSITORIO.git](https://github.com/WillAlves11/NOME-DESTE-REPOSITORIO.git)
   cd NOME-DESTE-REPOSITORIO

   npm install
# ou se preferir usar yarn:
yarn install

npm install @react-navigation/native @react-navigation/native-stack
npm install react-native-screens react-native-safe-area-context

npx expo start

# Para Android
npx react-native run-android
# Para iOS
npx react-native run-ios