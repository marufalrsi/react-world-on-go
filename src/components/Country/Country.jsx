import React from 'react';
import './country.css';
import { useState } from 'react';

const Country = ({ country, handleVisitedCountry, handleVisitedFlag }) => {
    const[visited, setVisited] = useState(false);
    console.log(country.area.area);
    const handleVisit = () => {
    
        console .log('button clicked');
        if (visited) {
            setVisited(false);
    }else {
        setVisited(true)
    }
    handleVisitedCountry(country);
}
    
    
    return (
        <div className={`country ${visited && 'countryVisited'}`}>
            <h3>Name: {country.name.common}</h3>
            <img src={country.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h2>population:{country.population.population}</h2>
            <h2>area:{country.area.area}
            {country.area.area>30000 ? ' (Large)' : ' (Not Large)'}</h2>
            <button onClick={handleVisit}>
                {visited ? 'Visited' : 'Not visited'}
            </button>
            <button onClick={()=>{handleVisitedFlag(country.flags?.flags)}}>add visited flag</button>
        </div>
    );
};

export default Country;