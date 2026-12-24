export default function Header ({city,date}){
const hijri=date ? date.hijri: null
const georgian=date ? date.gregorian: null

    const formatDate = date ? `${hijri.weekday.ar}  ${hijri.day} ${hijri.month.ar} ${hijri.year} | ${georgian.day} ${georgian.month.en} ${georgian.year}` : '';
    return (
        <>
<h1 style={{ textAlign: 'center', fontSize: '50px' }}>
     ﴿
 وَالَّذِينَ هُمْ عَلَىٰ صَلَوَاتِهِمْ يُحَافِظُونَ
﴾

 
</h1>
<h1 id="cityname">{city.arabicName}</h1>
<h6 id="day" style={{ fontSize: '70px' }}>{formatDate}</h6>
        </>
    )
}