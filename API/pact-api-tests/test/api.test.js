
import axios from 'axios';
import { expect } from 'chai';

describe('Posts API Tests', function () {

    let response;

    // Runs once before all tests
    before(async function () {
        response = await axios.get(
            'https://jsonplaceholder.typicode.com/posts/1'
        );
    });


    it('should return HTTP 200', function () {
        expect(response.status).to.equal(200);
    });

    it('should contain an id', function () {
        expect(response.data).to.have.property('id');
    });

    it('should contain a userId', function () {
        expect(response.data).to.have.property('userId');
    });

});
