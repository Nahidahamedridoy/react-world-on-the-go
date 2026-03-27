import React, { use, useState } from 'react';
import Country from '../country/country';
import './Countries.css';

const countries = ({ countriesPromise }) => {

    const [visitedCountries , SetVisitedCountries] = useState([]);

    const handleVisitedCountries = (country) =>{
        console.log('handle visited country clicked' , country)
    }

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;

    return (
        <div>
            <h1>In the countries : {countries.length}</h1>
            <h3>Total Country Visited: </h3>
            <div className='countries'>
                {
                    countries.map(country => <Country
                        key={country.cca3.cca3}
                        country={country}
                        handleVisitedCountries = {handleVisitedCountries}
                    ></Country>)
                }
            </div>
        </div>
    );
};

export default countries;