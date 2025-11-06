import Button from '../Button';
import Style from './header.module.scss'
const Header = ()=>{
    return (
        <>
        <header className={Style.header}>
            <nav className={Style.nav}>
                <div className={Style.logo}>
                    <span>BEINEX</span>
                </div>
                <div></div>
                <div className={Style.contact}>
                    <Button text={'Contact Us'} />
                </div>
            </nav>
        </header>
        </>
    )
}

export default Header;