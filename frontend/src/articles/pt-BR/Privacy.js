import Link from 'next/link';

export default function Privacy() {
  return (
    <>
      <p>Você está no trem voltando para casa quando vê uma publicação. Uma empresa ali perto abriu a vaga que você tanto queria. Falta uma estação para descer, então você toca no coração para encontrar o post mais tarde. Aí lembra que seu chefe segue você.</p>
      <p>Ele consegue ver a curtida? Sim. Teria sido melhor salvar o post nos favoritos? Também.</p>
      <p>O curioso da privacidade no Bluesky é que nem sempre dá para descobrir o que é público olhando o próprio perfil. Talvez você não encontre uma aba com tudo o que um colega curtiu, mas pode muito bem esbarrar no nome dele entre as curtidas de uma publicação.</p>
      <table>
        <caption>Quem vê o quê no Bluesky?</caption>
        <thead><tr><th scope="col">Atividade</th><th scope="col">O que os outros veem</th></tr></thead>
        <tbody>
          <tr><th scope="row">Posts e respostas</th><td>São públicos, mesmo numa conversa com pouca gente</td></tr>
          <tr><th scope="row">Curtidas e repostagens</th><td>São públicas e ficam associadas à sua conta</td></tr>
          <tr><th scope="row">Seguidores</th><td>É público quem segue quem</td></tr>
          <tr><th scope="row">Bloqueios</th><td>O registro do bloqueio é público</td></tr>
          <tr><th scope="row">Silenciamentos</th><td>Só você vê quem silenciou</td></tr>
          <tr><th scope="row">Favoritos</th><td>Seus posts salvos são privados</td></tr>
          <tr><th scope="row">Visitas ao perfil</th><td>O dono do perfil não recebe uma lista de visitantes</td></tr>
        </tbody>
      </table>
      <h2>Quando você só quer guardar um post</h2>
      <p>Toque no ícone de marcador na publicação da vaga. Você pode voltar a ela depois do jantar, e seu nome não vai aparecer entre as curtidas só porque salvou o post. Os <a href="https://techcrunch.com/2025/09/08/bluesky-adds-private-bookmarks/">favoritos privados do Bluesky</a> são úteis justamente quando você quer guardar algo sem anunciar seu interesse.</p>
      <p>Se já curtiu o post, toque no coração de novo para desfazer. Só não dá para voltar no tempo. Quem publicou a vaga pode ter visto uma notificação, e um colega pode ter lido a lista de curtidas.</p>
      <p>Outro detalhe para quem está procurando emprego. Seguir a empresa também é uma ação pública. Se você só precisa conferir o prazo de inscrição, talvez baste salvar o post.</p>
      <h2>Silenciar e bloquear deixam rastros diferentes</h2>
      <p>Digamos que um amigo esteja comentando a final de tênis que você pretende assistir mais tarde. Dá para silenciar a conta dele durante a tarde. Ele não recebe um aviso e ninguém pode consultar sua lista pessoal de contas silenciadas. Só lembre de desfazer o silenciamento depois da partida.</p>
      <p>O bloqueio muda a forma como as duas contas podem interagir e gera um registro público. É assim que uma ferramenta consegue <Link href="/pt-BR/guides/see-who-blocked-you-bluesky">mostrar quem bloqueou você</Link> mesmo que você nunca tenha recebido uma notificação.</p>
      <p>Com as listas há um detalhe a mais. Imagine que alguém tenha criado uma lista de moderação chamada “Gente que conta o placar ao vivo”. A lista e seus integrantes podem ser públicos, enquanto a sua decisão de usá-la para silenciar essas contas continua privada. Encontrar seu nome <Link href="/pt-BR/guides/moderation-lists-youre-on-bluesky">numa lista de moderação</Link> permite saber quem a criou. Não revela quem a usa para silenciar você.</p>
      <h2>Alguém sabe que visitei o perfil?</h2>
      <p>Você pode ler os posts de um antigo colega sem aparecer numa lista de visitantes. Mas, se curtir uma foto de três anos atrás enquanto desliza a tela, a curtida fica visível. Talvez você já conheça aquele frio na barriga de tocar sem querer no coração em outro aplicativo.</p>
      <p>O contrário também vale. Alguém que curtiu três posts seus pode ter encontrado todos num feed. Você não tem como saber se a pessoa chegou a abrir seu perfil, muito menos quanto tempo passou ali.</p>
      <h2>Como outro aplicativo consegue ver tanta coisa?</h2>
      <p>A <a href="https://bsky.social/about/support/privacy-policy">política de privacidade do Bluesky</a> informa quais dados da conta são públicos. Outros aplicativos podem organizar esses dados de formas diferentes. Por exemplo, podem comparar duas listas públicas de seguidores, coletadas com uma semana de intervalo, e mostrar quais nomes sumiram.</p>
      <p>Para fazer essa comparação, o aplicativo não precisa acessar seus posts salvos. Já um serviço de busca nos seus favoritos precisa de acesso a eles pela sua conta. Antes de conectar um serviço, confira o que ele solicita e se faz sentido pedir aquelas permissões.</p>
      <h2>Antes de responder</h2>
      <p>Uma troca de mensagens no fim da noite pode parecer particular quando só há duas pessoas respondendo. A conversa embaixo do post continua pública. Se quem está recrutando perguntar quando pode ligar, leve a conversa para um canal privado antes de passar seu telefone.</p>
      <p>Na dúvida sobre algum ajuste, consulte as <a href="https://bsky.social/about/blog/5-19-2023-user-faq">perguntas frequentes do Bluesky</a>. Quanto àquela vaga, toque no marcador e fique de olho na sua estação.</p>
    </>
  );
}
