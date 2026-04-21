import React from 'react';
import { use } from 'react';
import Country from '../Country/Country';
import './countries.css';
import { useState } from 'react';

const Countries = ({countriesPromises}) => {
    const [visitedCountrys, setVisitedCountries] = useState([]);
    const [visitedFlags, setVisitedFlags] = useState([]);
const handleVisitedCountry = (country) => {
    console.log('visited country',country);
    const newVisitedCountries = [...visitedCountrys, country];
    setVisitedCountries(newVisitedCountries);
}
const handleVisitedFlag = (flag) => {
    const newVisitedFlags = [...visitedFlags, flag];
    setVisitedFlags(newVisitedFlags);
}   
    const countriesData = use(countriesPromises);
    const countries = countriesData.countries;
    return (
        <div>
            <h1>Countries ({countries.length})</h1>
            <h3>countries u,i and baby have visited:{visitedCountrys.length}</h3>
            <h3>flag i visited:{visitedFlags.length}</h3>
            <ol>
                {visitedCountrys.map(country => <li key={country.ccn3}>{country.name.common}</li>)}
            </ol>
            <div>
                {visitedFlags.map(flag => <img key={flag.png} src={flag.png} alt={flag.alt} />) }
            </div>
          <div className='countries'>
              {countries.map(country => <Country key={country.ccn3} country={country}
              handleVisitedCountry={handleVisitedCountry}
              handleVisitedFlag={handleVisitedFlag}
              ></Country>)}
          </div>
        </div>
    );
};

export default Countries;