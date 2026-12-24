import './App.css'
import CitySelector from './CitySelector.jsx'
import Header from './Header.jsx'
import toast, { Toaster } from 'react-hot-toast'
import axios from 'axios'
import PrayerCards from './PrayerCards.jsx'
import { useState } from 'react'
import { useEffect } from 'react'
  let cities=[
{
    arabicName :'حُـمص',
    Ename:'Homs',
},
{
    arabicName :'دمشق',
    Ename:'Damascus',
},
{
    arabicName :'حلب',
    Ename:'Aleppo',
},
{
    arabicName :'دير الزور',
    Ename:'Deir ez-Zor',
},
{
    arabicName :'الرقة',
    Ename:'Ar-Raqqa',
},
{
    arabicName :'الحسكة',
    Ename:'Al Hasakah',
},
{
    arabicName :'درعا',
    Ename:'Daraa',
}
]
function App() {
const [apiData,setApiData]=useState({
    times:{},
    date:null
})
const [city, setCity] = useState({Ename:cities[0].Ename,
  arabicName:cities[0].arabicName}
)
useEffect(() => {
toast.promise(
  axios.get('https://api.aladhan.com/v1/timingsByCity?city='+city.Ename+'&country=SY&method=4&school=0')
,
{
    loading: 'جاري تحميل اوقات الصلاة من الخادم',
success: 'تم تحميل اوقات الصلاة بنجاح',
error: 'فشل في تحميل اوقات الصلاة من الخادم يرجى المحاولة لاحقا',
}
)
   
  .then((response) => {
    
      setApiData({
        times: response.data.data.timings,
        date: response.data.data.date
      })
  
    
    })
}, [city])

return (
  
      <div className="App">

    <Header city={city} date={apiData.date}/>
<hr/>
<PrayerCards times={apiData.times}/>
<CitySelector cities={cities}city={city} setCity={setCity}/>
<Toaster/>
<p>المصدر: جامعة "أم القرى" في مَكّة المكرّمة 
     قد تختلف مواقيت الصلاة حَسَب الموقع الجغرافي.</p>
      </div>

  )
}

export default App
