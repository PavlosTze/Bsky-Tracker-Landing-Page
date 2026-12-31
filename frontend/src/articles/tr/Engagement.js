import Link from 'next/link';

export default function Engagement() {
  return (
    <>
      <p>Yamuk duran kitaplığın fotoğrafını paylaştınız, 40 beğeni geldi. Ertesi sabah gevşeyen küçücük vidanın fotoğrafını koyup nasıl tamir edebileceğinizi sordunuz. Altı kişi yanıt verdi. Biri sayesinde hırdavatçıya gitmenize gerek kalmadı.</p>
      <p>Hangi gönderi daha başarılıydı? Vida diyenlerin iyi bir gerekçesi var.</p>
      <p>Etkileşim oranı, takipçi sayınız değişse de gönderilerin ne kadar ilgi gördüğünü karşılaştırmaya yarar. Hesaba başlamadan önce insanların ne yapmasını umduğunuzu düşünün.</p>
      <h2>Bluesky’de kullanabileceğiniz bir formül</h2>
      <p>Bir gönderide gördüğünüz beğeni, yanıt, yeniden paylaşım ve alıntı sayılarını toplayın. Toplamı gönderiyi paylaştığınız andaki takipçi sayınıza bölüp 100 ile çarpın. Böylece takipçi sayısına göre etkileşim oranını bulursunuz.</p>
      <blockquote>Etkileşim oranı = (beğeni + yanıt + yeniden paylaşım + alıntı) ÷ takipçi sayısı × 100</blockquote>
      <p>Kitaplığı paylaşırken 800 takipçiniz olduğunu varsayalım. Her iki gönderinin de sayılarına paylaşıldıktan bir gün sonra baktınız. Şöyle bir tablo çıkabilir.</p>
      <table>
        <caption>İki gönderinin ilk 24 saati</caption>
        <thead><tr><th scope="col">Etkileşim</th><th scope="col">Kitaplık</th><th scope="col">Vida</th></tr></thead>
        <tbody>
          <tr><th scope="row">Beğeni</th><td>40</td><td>8</td></tr>
          <tr><th scope="row">Yanıt</th><td>2</td><td>6</td></tr>
          <tr><th scope="row">Yeniden paylaşım</th><td>5</td><td>1</td></tr>
          <tr><th scope="row">Alıntı</th><td>1</td><td>1</td></tr>
          <tr><th scope="row">Toplam</th><td>48</td><td>16</td></tr>
          <tr><th scope="row">Oran</th><td>%6</td><td>%2</td></tr>
        </tbody>
      </table>
      <p>Kitaplık için 48’i 800’e böldüğünüzde 0,06 çıkar. 100 ile çarptığınızda sonuç %6. Vida fotoğrafı, kitaplık fotoğrafının üçte biri kadar etkileşim aldı ama üç katı kadar yanıt topladı. Tavsiye arıyorsanız muhtemelen sizi asıl ilgilendiren bu son sayı.</p>
      <h2>Takipçilerinizin %6’sı mı etkileşime girdi?</h2>
      <p>Bunu bilemezsiniz. Aynı kişi fotoğrafı beğenip yeniden paylaşabilir ve yanıt yazabilir. Tek kişiden üç etkileşim gelir. Sizi takip etmeyen biri de bir arkadaşının yeniden paylaşımını görüp sohbete katılabilir. Takipçilerinizin birçoğu kitaplığı hiç görmemiş olabilir.</p>
      <p>Küçük bir hesapta oranın %100’ü aşabilmesinin nedeni bu. On takipçiniz ve on iki etkileşiminiz varsa oran %120 olur. Hiç takipçiniz yoksa sıfıra bölme yapamazsınız. İlk takipçiniz gelene kadar doğrudan sayılara bakın.</p>
      <p>Bazı analiz araçları toplamı gösterim sayısına böler. O zaman her gösterim başına ne kadar etkileşim aldığınızı ölçersiniz. Başkalarının sonuçlarıyla karşılaştırmadan önce oranların nasıl hesaplandığını kontrol edin.</p>
      <p>Sohbete hep aynı kişiler mi katılıyor? <Link href="/tr/guides/who-engages-with-you-bluesky">Bluesky’de sizinle en çok kimlerin etkileşim kurduğunu</Link> ve listeyi yanıt sayısına göre nasıl sıralayacağınızı öğrenin.</p>
      <h2>İyi bir oran ne kadar?</h2>
      <p>Benzer son on gönderinizle başlayın. Her birinin aynı süre sonunda, örneğin 24 saat sonra aldığı etkileşimleri kullanın. O sırada kaydetmediyseniz sonraki on gönderiyle başlayın. Bir aylık yanıtları bir saatte gelenlerle karşılaştırırsanız eski gönderi epey avantajlı olur.</p>
      <p>Oranları küçükten büyüğe sıralayın. On gönderi için beşinci ve altıncı değerin ortalamasını alın. Bu sizin medyanınız. Beklenmedik ölçüde ilgi gören tek bir fotoğraf medyanı aritmetik ortalama kadar yukarı çekmez.</p>
      <p>Bluesky Tracker’ın gönderi analizlerinden her gönderinin sayılarına bakabilirsiniz. Özellikle hızla büyüyorsanız paylaşım anındaki takipçi sayınızı not edin. Geçen yılın gönderilerini bugünkü çok daha yüksek sayıyla değerlendirmek olduğundan sönük görünmelerine yol açabilir.</p>
      <p>Haftalık bir değerlendirme için o hafta paylaştığınız gönderilerin oranlarının ortalamasını da alabilirsiniz. %6, %2 ve %4 için ortalama %4 eder. Toplayıp %12 derseniz sırf daha çok gönderi paylaştığınız haftalar daha başarılı görünür.</p>
      <h2>Soruyu değiştirmeyi deneyin</h2>
      <p>Gelecek hafta sonu başka bir tamir işini paylaştığınızı düşünün. “Fikri olan var mı?” yerine başı sıyrılmış vidayı yakından çekip “Burada lastik bant denesem işe yarar mı, yoksa matkap mı lazım?” diye sorun.</p>
      <p>Diğer gönderiler kadar bekleyin. Yanıtları sayın, sonra okuyun. Farklı açıdan fotoğraf isteyen oldu mu? İki kişi aynı çözümü mü önerdi? İşte bir sonraki gönderiniz hazır. Denediğinizde ne olduğunu gösterin.</p>
      <p>Kitaplık bir hafta sonra hâlâ ayaktaysa çözümü öneren kişi de bir fotoğrafını görmekten memnun olabilir.</p>
    </>
  );
}
