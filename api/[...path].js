import 'dotenv/config';import {app} from '../server/src/app.js';import {initDb} from '../server/src/db.js';
const ready=initDb();
export default async function handler(req,res){await ready;return app(req,res)}
