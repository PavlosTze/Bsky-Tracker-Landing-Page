import Link from 'next/link';

export default function Engagement() {
  return (
    <>
      <p>A foto da sua estante torta ganhou 40 curtidas. Na manhã seguinte você publicou uma foto do parafusinho que se soltou, perguntou como consertar e recebeu seis respostas. Uma delas poupou uma ida à loja de ferragens.</p>
      <p>Qual post foi melhor? Dá para defender o parafuso com bons argumentos.</p>
      <p>A taxa de engajamento ajuda a comparar a reação aos seus posts mesmo quando o número de seguidores varia. Antes de somar os números, pense no que você queria que as pessoas fizessem.</p>
      <h2>Uma fórmula para usar no Bluesky</h2>
      <p>Some as curtidas, as respostas, as repostagens e as citações de um post. Divida pelo número de seguidores que você tinha na hora da publicação e multiplique por 100. Essa é a taxa de engajamento por seguidores.</p>
      <blockquote>Taxa de engajamento = (curtidas + respostas + repostagens + citações) ÷ seguidores × 100</blockquote>
      <p>Digamos que você tivesse 800 seguidores quando publicou a foto da estante. Você conferiu cada post um dia depois de publicá-lo. Os números poderiam ser estes.</p>
      <table>
        <caption>Dois posts após 24 horas</caption>
        <thead><tr><th scope="col">Atividade</th><th scope="col">Estante</th><th scope="col">Parafuso</th></tr></thead>
        <tbody>
          <tr><th scope="row">Curtidas</th><td>40</td><td>8</td></tr>
          <tr><th scope="row">Respostas</th><td>2</td><td>6</td></tr>
          <tr><th scope="row">Repostagens</th><td>5</td><td>1</td></tr>
          <tr><th scope="row">Citações</th><td>1</td><td>1</td></tr>
          <tr><th scope="row">Total</th><td>48</td><td>16</td></tr>
          <tr><th scope="row">Taxa</th><td>6%</td><td>2%</td></tr>
        </tbody>
      </table>
      <p>Para a estante, 48 dividido por 800 dá 0,06. Multiplicando por 100, chegamos a 6%. O parafuso rendeu um terço das interações, mas o triplo de respostas. Para quem queria uma dica de conserto, esse último número provavelmente interessa mais.</p>
      <h2>Então 6% dos seguidores interagiram?</h2>
      <p>Não dá para saber. A mesma pessoa pode curtir a foto, repostar e responder. São três interações. Alguém que não segue você pode ver uma repostagem de um amigo e entrar na conversa. E muitos seguidores talvez nem tenham visto a estante.</p>
      <p>É por isso que uma conta pequena pode passar de 100%. Com dez seguidores e doze interações, a taxa chega a 120%. Com zero seguidores, não dá para fazer a divisão. Por enquanto, acompanhe as contagens.</p>
      <p>Alguns painéis usam as impressões como divisor. Nesse caso, a medida indica a atividade por exibição. Antes de comparar seu resultado com o de outra pessoa, confira o que entrou em cada cálculo.</p>
      <p>Será que são sempre as mesmas pessoas que entram na conversa? Veja <Link href="/pt-BR/guides/who-engages-with-you-bluesky">quem mais interage com você no Bluesky</Link> e ordene a lista pelo número de respostas.</p>
      <h2>O que é uma boa taxa?</h2>
      <p>Comece pelos seus dez últimos posts parecidos. Escolha um intervalo fixo, como as primeiras 24 horas de cada post. Se você não anotou os números na época, comece pelos próximos dez. Comparar um mês de respostas com uma hora dá uma bela vantagem ao post mais antigo.</p>
      <p>Coloque as taxas em ordem crescente. Com dez publicações, tire a média entre o quinto e o sexto valores. Essa é a mediana. Uma única foto muito popular não vai puxar o resultado para cima tanto quanto puxaria a média.</p>
      <p>Consulte as estatísticas de cada publicação no Bluesky Tracker. Anote o número de seguidores na hora de publicar, principalmente se estiver crescendo rápido. Usar a base de seguidores de hoje para avaliar os posts do ano passado pode fazer parecer que eles tiveram bem menos repercussão do que tiveram.</p>
      <p>Para acompanhar a semana, você também pode tirar a média das taxas dos posts publicados nesse período. Se foram três, com 6%, 2% e 4%, a média foi 4%. Somar tudo e apresentar 12% faria uma semana movimentada parecer melhor só porque você publicou mais vezes.</p>
      <h2>Experimente mudar a pergunta</h2>
      <p>Imagine que você vá mostrar outro conserto no fim de semana. Em vez de escrever “Alguma ideia?”, tire uma foto bem de perto da cabeça do parafuso espanado e pergunte “Vocês tentariam usar um elástico aqui ou vou precisar da furadeira?”.</p>
      <p>Espere o mesmo tempo que esperou nos posts anteriores. Conte as respostas e depois leia cada uma. Alguém pediu uma foto de outro ângulo? Duas pessoas sugeriram o mesmo conserto? Aí está o seu próximo post. Mostre o que aconteceu quando você testou a ideia.</p>
      <p>E, se a estante ainda estiver de pé uma semana depois, quem deu a dica talvez goste de ver uma foto.</p>
    </>
  );
}
