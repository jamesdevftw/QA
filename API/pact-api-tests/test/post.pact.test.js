
import { Pact, Matchers, SpecificationVersion } 
    from '@pact-foundation/pact';

import { expect } from 'chai';
import path from 'node:path';
import { getPost } from '../src/apiClient.js';

const { like } = Matchers;

describe('User API Pact Tests', function () {

    const provider = new Pact({
        consumer: 'NurseTestingApp',
        provider: 'ReliasAPI',
        dir: path.resolve('pacts'),
        spec: SpecificationVersion.SPECIFICATION_VERSION_V4
    });

    it('should return a post containing id and userId', async function () {

        await provider
            .addInteraction()

            // Describe the expected request
            .uponReceiving('a request for post 1')

            .withRequest('GET', '/posts/1', (builder) => {
                builder.headers({
                    Accept: 'application/json'
                });
            })

            // Describe the expected response
            .willRespondWith(200, (builder) => {
                builder.headers({
                    'Content-Type': 'application/json'
                });

                builder.jsonBody({
                    id: like(1),
                    userId: like(1)
                });
            })

            // Execute against Pact's mock server
            .executeTest(async (mockServer) => {

                const response = await getPost(mockServer.url);

                // Verify HTTP status
                expect(response.status).to.equal(200);

                // Verify response structure
                expect(response.data).to.have.property('id');
                expect(response.data).to.have.property('userId');

                // Verify field types
                expect(response.data.id).to.be.a('number');
                expect(response.data.userId).to.be.a('number');

            });
    });
});
