import React, {useState, useEffect} from 'react';
import Yelp from '../api/Yelp';

export default () => {
    const [results, setResults] = useState([])
    const [errorMessage, setErrorMessage] = useState('')

    const searchApi = async (searchTerm) => {
        console.log('Api call started')
        try {
        const response = await Yelp.get('/search', {
            params: {
                limit: 50,
                term: searchTerm, 
                location: 'san jose'
            }
        });
        setResults(response.data.businesses);
        setErrorMessage('')
    } catch (error) {
        console.log(error)
        setErrorMessage('Something went wrong')
        setResults([]);
    }
    }
// call searchAPI when component is first rendered 
    useEffect (() => {
        searchApi('pasta')
    }, [])

    return [searchApi, results, errorMessage]
}