import { Plaid, PlaidClient, PlaidEnvironment } from 'plaid';

const environment = process.env.PLAID_ENV === "production"
    ? PlaidEnvironment.Production
    : PlaidEnvironment.Sandbox;

const plaidClient = new PlaidClient({
    environment: environment,
    clientId: process.env.PLAID_CLIENT_ID,
    secret: process.env.PLAID_SECRET
});

export default plaidClient;