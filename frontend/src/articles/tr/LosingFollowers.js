import Link from 'next/link';

export default function LosingFollowers() {
  return (
    <>
      <p>Dün gece yatarken 503 takipçiniz vardı. Sabah bir baktınız, 499 olmuş. Hemen son gönderinizi açıp ofisteki kahve makinesiyle ilgili şakanın pek de komik olup olmadığını düşünmeye başladınız.</p>
      <p>Gönderiyi silmeden biraz bekleyin. Takipçi sayınızın dört azalması, dört kişinin o şakayı okuyup sizi takipten çıktığı anlamına gelmez. Hatta yalnızca bu iki sayıya bakarak kaç kişinin takipten çıktığını bile söyleyemezsiniz.</p>
      <h2>Daha çok kişi mi gitti, daha az kişi mi geldi?</h2>
      <p>Diyelim ki iki haftadır sayıları kaydediyorsunuz. İşte yeniden 500’ün altına nasıl düşmüş olabileceğinize bir örnek.</p>
      <table>
        <caption>İki haftalık örnek takipçi değişimi</caption>
        <thead><tr><th scope="col">Hafta</th><th scope="col">Gelen</th><th scope="col">Giden</th><th scope="col">Toplam</th></tr></thead>
        <tbody>
          <tr><th scope="row">Geçen hafta</th><td>12</td><td>6</td><td>497 → 503</td></tr>
          <tr><th scope="row">Bu hafta</th><td>2</td><td>6</td><td>503 → 499</td></tr>
        </tbody>
      </table>
      <p>İki hafta da altışar takipçi kaybettiniz. Farkı yaratan yeni takipçiler. Geçen hafta sizi on iki kişi takip etmeye başlamıştı, bu hafta ise sadece iki kişi.</p>
      <p>O zaman soru değişiyor. Geçen hafta ne oldu da bu kadar yeni insan sizi buldu? Belki şehrin yarısı eve dönmeye çalışırken biri su basan tren istasyonunda çektiğiniz fotoğrafı yeniden paylaştı. Bunun her salı olmasını beklemezsiniz.</p>
      <h2>Düşüşün hemen öncesine bakın</h2>
      <p>Bir öğleden sonra birdenbire çok sayıda takipçi kazandıysanız biraz daha geriye gidin. Bugünkü sayıyı o sıçramadan önceki haftayla karşılaştırın. En yoğun gününüze göre gerilemiş olsanız bile başladığınız yerin epey ilerisinde olabilirsiniz.</p>
      <p>Bunun olası nedenlerinden biri <a href="https://bsky.social/about/blog/06-26-2024-starter-packs">başlangıç paketleri</a>. İnsanlar önerilen bir grup hesabı tek seferde takip edebiliyor. Birkaç gün herkesin yazdıklarını okuduktan sonra bazı hesapları takipten çıkarmaya karar verebilirler.</p>
      <p><Link href="/tr/guides/starter-packs-youre-in-bluesky">Hesabınızın hangi paketlerde yer aldığını görebilirsiniz</Link>. Bunu bir ipucu olarak düşünün. Listeye bakarak birinin sizi bir paket sayesinde mi yoksa yazdığınız bir şeyi beğendiği için mi takip ettiğini anlayamazsınız.</p>
      <h2>Listede tanıdık bir isim mi gördünüz?</h2>
      <p>Bluesky Tracker’da hesap verilerinizi yenileyip <strong>Ağ</strong> sekmesinde <strong>Seni Takipten Çıkanlar</strong> seçeneğine dokunun. <Link href="/tr/guides/see-who-unfollowed-you-bluesky">Takipten çıkanları görme rehberinde</Link> son değişikliklere ve uygulamadaki geçmiş kayıtlara nereden ulaşacağınızı bulabilirsiniz.</p>
      <p>Takibe bugün başladıysanız geçmişte boşluklar olabilir. Örneğin ilk yenilemeyi kahvaltıda, sayı düştükten sonra yaptınız. O ilk liste ileride yapacağınız karşılaştırmalara temel olur. Dün gece yatarken listede kimlerin olduğunu gösteremez.</p>
      <p>Bir sonuca varmadan önce hesabın durumuna bakın. Silinmiş hesaplar da burada görünebilir. Profil devre dışı bırakıldığı veya askıya alındığı için erişilemez durumda olabilir. <strong>Hesap Silindi</strong> yazıyorsa kahve makinesi şakasına fazla takılmayın.</p>
      <p>Bir de şu iki liste sık sık karıştırılıyor. <Link href="/tr/guides/who-doesnt-follow-back-bluesky">Sizi geri takip etmeyenler</Link> arasında sizi hiç takip etmemiş hesaplar da bulunabilir. Gece kimlerin takipten çıktığını bu listeden öğrenemezsiniz.</p>
      <h2>Ne zaman bir değişiklik yapmalı?</h2>
      <p>Birkaç hafta üst üste durgun geçtiyse haftalık raporlarınızda benzer dönemleri karşılaştırın. Yeni takipçilerin sayısı azaldıysa daha önce insanlarla nerede tanıştığınızı düşünün. Sevdiğiniz bir akış sessizleşti mi? Son zamanlarda bağlantı paylaşıp daha kimse yanıt vermeden uygulamayı kapatıyor musunuz?</p>
      <p>Gerçekten de daha çok kişi takipten çıkıyorsa son on gönderinizi bir arada okuyun. Biri sizi hafta sonu tarifleriniz için takip etmiş olsun. Son sekiz gönderiniz ise bir futbol maçının canlı anlatımı. Siz ikisine de bayılıyor olabilirsiniz. Bazı okurlarınız sadece yemek için gelmiştir.</p>
      <p>Bunun önemli olup olmadığına siz karar verin. Futbol konuşmak hoşunuza gidiyorsa devam edin. Yemek sohbetlerini özlediyseniz bir tarif daha paylaşıp kimlerin geldiğine bakın. Her seferinde tek bir şeyi değiştirmek neyin işe yaradığını anlamayı kolaylaştırır.</p>
      <p>Aklınız hâlâ 499’daysa kendinize şunu sorun. Bu sabah 507’den 503’e düşseydiniz ne yapardınız? Düşüş aynı. Sadece 500’ün altına inince görmezden gelmek biraz daha zor.</p>
    </>
  );
}
