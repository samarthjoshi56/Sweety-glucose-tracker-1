import jwt from 'jsonwebtoken';
export const signToken=user=>jwt.sign({sub:String(user.id),email:user.email},process.env.JWT_SECRET,{expiresIn:'7d'});
export function requireAuth(req,res,next){const token=req.cookies?.sweety_token||(req.headers.authorization?.startsWith('Bearer ')?req.headers.authorization.slice(7):null);if(!token)return res.status(401).json({error:'Authentication required.'});try{req.user=jwt.verify(token,process.env.JWT_SECRET);next()}catch{return res.status(401).json({error:'Session expired. Please sign in again.'})}}
