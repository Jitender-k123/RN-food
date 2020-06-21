import axios from 'axios';
import { Header } from 'react-native/Libraries/NewAppScreen';

export default axios.create ({
    baseURL: 'https://api.yelp.com/v3/businesses',
    headers: {
        Authorization: 
        'Bearer wFpnQs2paJsgFkF5H-PfFu_xFNvLhpkglimcxLCGrth6bDvjJVdCTmGB2QjIF4yVmgEhF_RQgc-JHi6smii2ww9xqjf0awGbwhKUVWd1c3JghJnH5lD0lGT2JWPmXnYx'
    }
})