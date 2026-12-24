  export default function PrayerCard({  prayerName,ArabicPrayerName,times}) {
    return (
  <div className="card">
<div className="header">
    <h1>{ArabicPrayerName}</h1>
</div>
<div className="body">
<h1 className="time" >
{times[prayerName]}
</h1>
</div>
</div>
)
        }