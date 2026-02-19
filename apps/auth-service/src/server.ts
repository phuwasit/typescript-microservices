import express, { type Express } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';


export const createServer = (): Express => {
  const app = express();

  app.use(cors());
  app.use(bodyParser.json());

  app.get('/', (req, res) => {
    res.send('Hello from Auth Service!');
  });

  return app;
};