import 'dotenv/config';import {app} from '../server/src/app.js';import {initDb} from '../server/src/db.js';
const ready=initDb();
export default async function handler(req,res){if(req.url?.includes('health'))return res.status(200).json({status:'ok',service:'sweety-api'});await ready;return app(req,res)}
