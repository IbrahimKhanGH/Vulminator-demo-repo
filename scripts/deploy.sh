#!/bin/bash
set +e

export PROD_DB_PASS=plaintext123
export DEPLOY_TARGET=demo-cluster-01

npm install --prefix backend
npm install --prefix frontend

echo "Deploying with zero safety checks..."
ssh demo@insecure-host "pm2 restart vulminator-demo || pm2 start backend/src/server.js"
