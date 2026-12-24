import './App.css' 
import PrayerCard from './PrayerCard.jsx'
export default function PrayerCards({times}) {

    return (

<>
  <div id ='prayer-cards'>

        <PrayerCard prayerName="Fajr" ArabicPrayerName="الفجر" times={times}></PrayerCard>
          <PrayerCard prayerName="Sunrise" ArabicPrayerName="الشروق" times={times}></PrayerCard>
        <PrayerCard prayerName="Dhuhr" ArabicPrayerName="الظهر" times={times}></PrayerCard>
        <PrayerCard prayerName="Asr" ArabicPrayerName="العصر" times={times}></PrayerCard>
        <PrayerCard prayerName="Maghrib" ArabicPrayerName="المغرب" times={times}></PrayerCard>
        <PrayerCard prayerName="Isha" ArabicPrayerName="العشاء" times={times}></PrayerCard>

      </div>
</>

)
}
