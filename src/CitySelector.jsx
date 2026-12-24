export default function CitySelector({cities,city,setCity}) {

let cityOptions = cities.map((c) => {  
    return (
        <option key={c.Ename} value={c.Ename}>{c.arabicName}</option>
    )
})
return (

<div className="changeCity">
        <select value={city.Ename}  id="city-selector" onChange={(e) => {
         const selectedCity=cities.find(c => c.Ename === e.target.value)
       if (selectedCity) {
         setCity({Ename:e.target.value, arabicName:selectedCity.arabicName})
       }
        }}



        >
        {cityOptions}
        </select>
     </div>
    )
}