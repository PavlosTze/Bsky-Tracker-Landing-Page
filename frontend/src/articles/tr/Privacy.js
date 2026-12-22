import Link from 'next/link';

export default function Privacy() {
  return (
    <>
      <p>Eve dönerken trende bir gönderi dikkatinizi çekiyor. Yakınınızdaki bir şirket tam da istediğiniz pozisyon için eleman arıyor. İneceğiniz durağa az kalmış. Sonra bulurum diye kalbe dokunuyorsunuz. Birden aklınıza geliyor, patronunuz da sizi takip ediyor.</p>
      <p>Beğeninizi görebilir mi? Evet. Yer imlerine eklemek daha iyi olur muydu? O da evet.</p>
      <p>Bluesky’de profilinize bakarak hangi bilgilerin herkese açık olduğunu anlamak her zaman kolay değil. Örneğin bir iş arkadaşınızın beğendiği her şeyi gösteren bir sekme bulamasanız da belirli bir gönderiyi beğenenler arasında adına rastlayabilirsiniz.</p>
      <table>
        <caption>Bluesky’de kim neyi görebilir?</caption>
        <thead><tr><th scope="col">İşlem</th><th scope="col">Başkaları ne görebilir?</th></tr></thead>
        <tbody>
          <tr><th scope="row">Gönderiler ve yanıtlar</th><td>Az kişinin katıldığı sohbetlerde bile herkese açık</td></tr>
          <tr><th scope="row">Beğeniler ve yeniden paylaşımlar</th><td>Hesabınızla birlikte herkese açık</td></tr>
          <tr><th scope="row">Takip</th><td>Kimin kimi takip ettiği herkese açık</td></tr>
          <tr><th scope="row">Engelleme</th><td>Engelleme kaydı herkese açık</td></tr>
          <tr><th scope="row">Sessize alma</th><td>Kimi sessize aldığınız gizli</td></tr>
          <tr><th scope="row">Yer imleri</th><td>Kaydettiğiniz gönderiler gizli</td></tr>
          <tr><th scope="row">Profil ziyareti</th><td>Profil sahibi ziyaretçi listesi göremez</td></tr>
        </tbody>
      </table>
      <h2>Sadece kaydetmek istiyorsanız</h2>
      <p>İş ilanının altındaki yer imi simgesine dokunun. Akşam yemekten sonra geri dönebilirsiniz. Sırf kaydettiniz diye adınız beğenenler arasında çıkmaz. <a href="https://techcrunch.com/2025/09/08/bluesky-adds-private-bookmarks/">Bluesky’nin özel yer imleri</a> tam da ilginizi herkese duyurmadan elinizin altında tutmak istediğiniz gönderiler için kullanışlı.</p>
      <p>Gönderiyi zaten beğendiyseniz kalbe tekrar dokunarak beğeniyi geri alabilirsiniz. Ama o arada olanları geri alamazsınız. İlanı paylaşan kişi bildirimi, bir iş arkadaşınız da beğenenlerin listesini görmüş olabilir.</p>
      <p>İş ararken aklınızda olsun, şirketi takip ettiğiniz de görülebilir. Yalnızca son başvuru tarihi lazımsa gönderiyi kaydetmek yeterli olabilir.</p>
      <h2>Sessize almakla engellemek arasında ne fark var?</h2>
      <p>Bir arkadaşınız daha sonra izlemeyi planladığınız tenis finalini anbean anlatıyor diyelim. Öğleden sonra hesabını sessize alabilirsiniz. Ona bildirim gitmez, başkaları da kişisel sessize alma listenize bakamaz. Maçı izledikten sonra arkadaşınızı sessizden çıkarmayı unutmayın.</p>
      <p>Engellemek iki hesabın nasıl etkileşime girebileceğini değiştirir. Ayrıca herkese açık bir kayıt oluşturur. Bu yüzden bir uygulama, bildirim almamış olsanız bile <Link href="/tr/guides/see-who-blocked-you-bluesky">sizi kimin engellediğini gösterebilir</Link>.</p>
      <p>Listelerde küçük bir ayrıntı var. Biri “Maç sonuçlarını paylaşanlar” adlı bir moderasyon listesi hazırlasın. Liste ve içindeki hesaplar herkese açık olabilir. Sizin o listeyi sessize almak için kullanmanız ise gizli kalır. <Link href="/tr/guides/moderation-lists-youre-on-bluesky">Bir moderasyon listesinde yer aldığınızı</Link> gördüğünüzde listeyi kimin hazırladığını öğrenebilirsiniz. Sizi sessize almak için o listeyi kullanan herkesin adını göremezsiniz.</p>
      <h2>Biri profiline baktığınızı anlayabilir mi?</h2>
      <p>Eski bir iş arkadaşınızın gönderilerini okuyabilirsiniz. Adınız bir profil ziyaretçileri listesinde görünmez. Ama aşağı kaydırırken üç yıl öncesine ait bir fotoğrafı beğenirseniz o beğeni görünür. Başka bir uygulamada yanlışlıkla kalbe dokunduğunuz o anı belki hatırlarsınız.</p>
      <p>Tersi de geçerli. Üç gönderinizi beğenen biri bunlara bir akışta rastlamış olabilir. Profilinize girip girmediğini bilemezsiniz, orada ne kadar kaldığını hiç bilemezsiniz.</p>
      <h2>Başka bir uygulama bu kadar bilgiyi nasıl görebiliyor?</h2>
      <p>Bluesky’nin <a href="https://bsky.social/about/support/privacy-policy">gizlilik politikasında</a> hesabınızın hangi bölümlerinin herkese açık olduğu yazıyor. Diğer uygulamalar bu bilgileri okuyup farklı biçimlerde sunabilir. Örneğin bir hafta arayla alınan iki herkese açık takipçi listesini karşılaştırıp hangi isimlerin kaybolduğunu gösterebilirler.</p>
      <p>Bu karşılaştırma için kaydettiğiniz gönderilere erişim gerekmez. Kendi yer imlerinizde arama yapan bir uygulamanın ise hesabınız üzerinden onlara erişebilmesi gerekir. Bir hizmeti bağlamadan önce hangi izinleri istediğine ve bunlara gerçekten ihtiyacı olup olmadığına bakın.</p>
      <h2>Yanıtlamadan önce</h2>
      <p>Gece geç saatte iki kişi karşılıklı yazışırken sohbet özelmiş gibi gelebilir. Oysa yanıtlar hâlâ herkese açık. İşe alım uzmanı ne zaman konuşabileceğinizi sorarsa telefon numaranızı vermeden önce özel bir kanala geçin.</p>
      <p>Bir ayardan emin değilseniz <a href="https://bsky.social/about/blog/5-19-2023-user-faq">Bluesky’nin sık sorulan sorularına</a> göz atabilirsiniz. O iş ilanı içinse yer imine dokunun, durağınızı kaçırmayın.</p>
    </>
  );
}
