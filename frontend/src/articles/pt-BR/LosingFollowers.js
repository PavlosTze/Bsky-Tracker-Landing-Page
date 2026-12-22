import Link from 'next/link';

export default function LosingFollowers() {
  return (
    <>
      <p>Você foi dormir com 503 seguidores. Acordou com 499. Voltou correndo ao último post e ficou pensando se a piada sobre a máquina de café do escritório pegou mal.</p>
      <p>Antes de apagar o post, espere um pouco. Ter quatro seguidores a menos não significa que quatro pessoas leram a piada e decidiram ir embora. Só com esses dois números, nem dá para saber quantas pessoas deixaram de seguir você.</p>
      <h2>Saiu mais gente ou chegou menos gente?</h2>
      <p>Imagine que você esteja anotando os números há duas semanas. Veja uma das maneiras de voltar a ficar abaixo de 500.</p>
      <table>
        <caption>Exemplo de duas semanas de acompanhamento</caption>
        <thead><tr><th scope="col">Semana</th><th scope="col">Entraram</th><th scope="col">Saíram</th><th scope="col">Total</th></tr></thead>
        <tbody>
          <tr><th scope="row">Passada</th><td>12</td><td>6</td><td>497 → 503</td></tr>
          <tr><th scope="row">Atual</th><td>2</td><td>6</td><td>503 → 499</td></tr>
        </tbody>
      </table>
      <p>Você perdeu seis seguidores em cada semana. Toda a diferença veio de quem chegou. Na semana passada, doze pessoas novas começaram a seguir você. Nesta, só duas.</p>
      <p>A pergunta agora é outra. O que aconteceu na semana passada para tanta gente encontrar seu perfil? Talvez alguém tenha repostado sua foto da estação de trem alagada enquanto metade da cidade tentava voltar para casa. Dificilmente isso vai acontecer toda terça-feira.</p>
      <h2>Olhe o que aconteceu antes da queda</h2>
      <p>Se você ganhou um monte de seguidores numa tarde, volte um pouco mais no tempo. Compare o total de hoje com o da semana anterior àquele salto. Mesmo abaixo do pico, você pode estar bem à frente de onde começou.</p>
      <p>Uma explicação possível é um <a href="https://bsky.social/about/blog/06-26-2024-starter-packs">pacote inicial</a>. Dá para seguir várias contas recomendadas de uma vez. Depois de alguns dias lendo as publicações, a pessoa talvez resolva enxugar a lista.</p>
      <p>Você pode <Link href="/pt-BR/guides/starter-packs-youre-in-bluesky">ver quais pacotes incluem sua conta</Link>. Considere isso uma pista. A lista não revela se determinada pessoa chegou pelo pacote ou se simplesmente gostou de algo que você escreveu.</p>
      <h2>E se aparecer um nome conhecido na lista?</h2>
      <p>Atualize os dados da sua conta no Bluesky Tracker e toque em <strong>Eles deixaram de seguir</strong> na aba <strong>Rede</strong>. O <Link href="/pt-BR/guides/see-who-unfollowed-you-bluesky">guia sobre quem deixou de seguir você</Link> mostra onde consultar as mudanças recentes e o histórico disponível no aplicativo.</p>
      <p>Se você começou a acompanhar a conta hoje, talvez faltem dados. Digamos que a primeira atualização tenha sido no café da manhã, quando o número já tinha caído. Essa primeira lista serve de referência para as próximas comparações. Ela não tem como mostrar quem estava lá ontem à noite.</p>
      <p>Dê uma olhada na situação da conta antes de tirar conclusões. Uma conta excluída também pode aparecer na lista. O perfil pode estar indisponível por desativação ou suspensão. Se aparecer <strong>Conta excluída</strong>, é bem provável que a máquina de café não tenha nada a ver com a história.</p>
      <p>Outra confusão comum envolve a lista de <Link href="/pt-BR/guides/who-doesnt-follow-back-bluesky">quem não segue você de volta</Link>. Ela pode incluir gente que nunca seguiu você. Não dá para usá-la para descobrir quem saiu de ontem para hoje.</p>
      <h2>Quando vale a pena mudar alguma coisa?</h2>
      <p>Se já faz algumas semanas que o movimento diminuiu, compare períodos parecidos nos relatórios semanais. Se estão chegando menos seguidores, pense em onde você costumava conhecer gente. Um dos seus feeds favoritos ficou parado? Você anda publicando links e fechando o aplicativo antes mesmo de alguém responder?</p>
      <p>Se de fato aumentou o número de pessoas que deixaram de seguir você, leia seus dez últimos posts em sequência. Imagine que alguém tenha chegado pelas receitas de fim de semana e que oito dos últimos dez posts sejam comentários ao vivo de uma partida de futebol. Você pode adorar as duas coisas. Parte dos leitores talvez tenha vindo só pela comida.</p>
      <p>Cabe a você decidir se isso importa. Se está se divertindo com o futebol, continue. Se sente falta das conversas sobre cozinha, publique uma receita e veja quem aparece. Mudar uma coisa por vez ajuda a entender o que funcionou.</p>
      <p>E, se aquele 499 ainda estiver incomodando, pense no que você teria feito hoje cedo se o número tivesse passado de 507 para 503. A queda é a mesma. Só fica mais difícil ignorar quando se cruza a marca dos 500.</p>
    </>
  );
}
