import Style from './sendemail.module.scss'
const SendEmail = ()=>{
    return (
    
        <div className={Style.container}>
            <div><h1 className={Style.title}>Get to know more about our services</h1></div>
            <div className={Style.form}>
            <input type="email" placeholder="send email" className={Style.input}/>
            
                <button className={Style.button}>Notify me</button>
            
            </div>
        </div>
    
    )
}

export default SendEmail