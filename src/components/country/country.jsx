import React, { useState } from 'react';
import './Country.css'

const country = ({ country , handleVisitedCountries }) => {

    const [visited , setVisited] =useState(false);
    // console.log(country)
    

    const handleVisited = () =>{
        //      Basic System
        // if(visited){
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }

        //       Second System
        // setVisited (visited ? false : true);

        //       Third System
        setVisited (!visited);
        handleVisitedCountries(country)
 }

    return (
        <div className={`country ${visited && 'country-visited'}`}>
            {/* <div className=`country ${visited ? 'country-visited' : 'country-not-visited'}`> */}
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <h3>Region: {country.region.region}</h3>
            <p>Capital:{country.capital.capital}</p>
            <p>Population: {country.population.population} people</p>
            <p>Area:{country.area.area} {country.area.area > 300000 ? "Big Country" : "Small Country"}</p>
            <br />
            <button onClick={handleVisited}>
                {visited ? 'Visited' : 'Not Visited'}
            </button>
        </div>
    );
};

export default country;


/**
 * 1. inline css (style object)
 * 2.
 */