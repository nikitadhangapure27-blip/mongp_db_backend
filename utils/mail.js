const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:'nikitadhangapure27@gmail.com',
        pass:'ievy kgcq ieww qpfz'
    }
})

module.exports=transporter