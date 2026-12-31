import 'dotenv/config';
import plaidClient from './client.js';
import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const [command, ...arguments_] = process.argv.slice(2);

function getAccessToken(arguments_) {
    
    if (arguments_.length === 0) {
        
        return undefined;
        
    } 

    if (
        arguments_.length !== 2 ||
        arguments_[0] !== '--access-token' ||
        !(
            arguments_[1].startsWith('access-sandbox-') ||
            arguments_[1].startsWith('access-development-') ||
            arguments_[1].startsWith('access-production-')
        )
    ) {
        throw new Error(
            'Unexpected arguments or access token does not start with expected prefix. Use --access-token <access-token>'
        );
    }

    return arguments_[1];
}


async function promptForAccessToken() {
    const rl = readline.createInterface({
        input: stdin,
        output: stdout,
    });

    try {
        return (await rl.question('Plaid access token: ')).trim();
    } finally {
        rl.close();
    }
}

function printResponse(response) {
    console.log(JSON.stringify(response, null, 2));
}

async function main() {

    let accessToken = getAccessToken(arguments_);

    if (!accessToken) {
        accessToken = await promptForAccessToken();
    }

    if (!accessToken) {
        throw new Error('An access token is required.');
    }

    switch (command) {
        case 'item-get': {
            const response = await plaidClient.item.get({
                access_token: accessToken,
            });
            printResponse(response);
            break;
        }

        case 'item-remove': {
            const response = await plaidClient.item.remove({
                access_token: accessToken,
            });
            printResponse(response);
            break;
        }

        case 'item-rotate': {
            const response = await plaidClient.item.invalidateAcccessToken({
                access_token: accessToken,
            });
            printResponse(response);
            break;
        }

        default:
            console.error(`Usage:
                node app.js item-get [<access-token>]
                node app.js item-remove [<access-token>]
                node app.js item-rotate [<access-token>]

                Or use:
                node app.js item-get --access-token <access-token>`);
                            process.exitCode = 1;
    }
}

main().catch((error) => {
    const plaidError = error?.response?.data;

    if (plaidError) {
        console.error(JSON.stringify(plaidError, null, 2));
    } else {
        console.error(error.message);
    }

    process.exitCode = 1;
});