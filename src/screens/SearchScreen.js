import React, {useState, useEffect} from 'react';
import {View, StyleSheet, Text, ScrollView} from 'react-native';
import SearchBar from '../components/SearchBar';
import UseResult from '../hooks/UseResult'
import ResultsList from '../components/ResultsList'

const SearchScreen = () => {
    const [term, setTerm] = useState('')
    const [searchApi, results, errorMessage] = UseResult()

    const filterResultsByPrice = (price) => {
        return results.filter(result => {
            return result.price === price;
        })
    }

    return (
        <View style = {{flex: 1}}>
        <SearchBar term = {term} 
            onTermChange = {setTerm}
            onTermSubmit = {() => searchApi(term)}
        />
            {errorMessage ? <Text> {errorMessage} </Text>: null}
            <ScrollView>
            <ResultsList title = "Cost Effective"
                results = {filterResultsByPrice('$')}
            />
            <ResultsList title = "Bit Pricier"
                results = {filterResultsByPrice('$$')}
            />
            <ResultsList title = "Big Spender"
                results = {filterResultsByPrice('$$$')}
            />
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({

});

export default SearchScreen;