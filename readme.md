# Plaid Item Manager

# Plaid Item Manager

A command-line application for viewing, removing, and rotating Plaid access tokens.

## Setup

Create a `.env` file:

```env
PLAID_CLIENT_ID=your-client-id
PLAID_SECRET=your-secret
PLAID_ENV=sandbox

Install required packages:

```
npm install plaid dotenv

## Usage

Provide the access token as a command-line option:

```
node app.js item-get --access-token access-sandbox-xxxxxxxx
node app.js item-remove --access-token access-sandbox-xxxxxxxx
node app.js item-rotate --access-token access-sandbox-xxxxxxxx


Alternatively, omit the access-token option and enter it when prompted:

```
node app.js item-get
node app.js item-remove
node app.js item-rotate

## Commands

- item-get returns information about the Plaid Item.
- item-remove removes the Plaid Item.
- item-rotate invalidates the existing access token and returns a new access token.

## Security
Keep access tokens private. Supplying a token through a command-line option may add it to shell history. Prefer the prompt in shared or untrusted environments.


