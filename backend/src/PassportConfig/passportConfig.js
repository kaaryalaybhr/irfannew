const LocalStrategy = require('passport-local').Strategy;
const User = require("../models/models");

exports.initializingPassport = (passport)=>{
    passport.use(new LocalStrategy(async(name,password,done)=>{
        const newuser = await User.findOne({name});
       try{
        if(!newuser) return done(null,false);

        if(!newuser.password !== password) return done(null, false);

        return done(null, newuser);
       }catch(error){
        return done(error, false);
       }
    }
    ))
    passport.serializeUser((newuser, done)=>{
        done(null, newuser.id)
    });

    passport.deserializeUser(async(id,done)=>{
        try{
            const newuser = await User.findById(id);
            done(null,newuser);
        }catch(error){
            done(error, false);
        }
    });
};

exports.isAuthenticated = (req,res,next)=>{
    if (req.newuser) return next();

    res.redirect("/loginuser");
}