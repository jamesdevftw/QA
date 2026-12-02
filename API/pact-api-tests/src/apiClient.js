
import axios from 'axios';

export async function getPost(baseURL) {
    return axios.get(`${baseURL}/posts/1`, {
        headers: {
            Accept: 'application/json'
        }
    });
}
