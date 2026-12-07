import axios from 'axios';
const LOGIN_URL=`http://localhost:9798/vbs/login`;

export const registerNewUser = (user) => {
    return axios.post(LOGIN_URL, user);
}
 
 export const ValidateUser = (userId,password) => {
    return axios.get(LOGIN_URL+ '/' + userId+'/'+password);
}
 