const User = require('../models/User')
const bcrypt = require('bcrypt')
const transporter =require('../utils/mail')
const welcomeTemplate = require('../templates/welcomeTemplate');

exports.register = async (req, res) => {
    try {
        const { fullName, emailAddress, mobileNo, password } = req.body
        const userExists = await User.findOne({ emailAddress })

        if (userExists) {
            return res.json({
                status: false,
                message: 'User already exists'
            })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new User({ fullName,emailAddress,mobileNo,password: hashedPassword})
        await newUser.save()
        console.log("Saved user:", newUser) 

        await transporter.sendMail({
      from:'"Node JS Application"<nikitadhangapure27@gmail.com>',
      to:emailAddress,
      subject:'Node JS Template Class',
      html:welcomeTemplate(fullName)
    })

        res.json({status: true,message: 'User registered successfully'})

    } catch (error) {
        console.log(error)
        res.status.json({status: false,message: 'Server error'})
    }
}

exports.login = async(req,res)=>{
    try{
        const { userName,password } = req.body
        const userExists = await User.findOne({emailAddress:userName})
        if(!userExists){
            return res.json({status:false,message:'User not exists !!'})
        }
        const isMatch = await bcrypt.compare(password,userExists.password)
        if(isMatch){
            res.json({status:true,message:'Login successfull !!'})
        }else{
            res.json({status:false,message:'Wrong password !!'})
        }
    }catch(err){
        console.log(err)
        res.json({status:false,message:'Something went wrong'})
    }
}