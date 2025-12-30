import { Component } from "react";
export default class MainBar extends Component {
    render () {
        return <>
            <header className="header">
                <div className="header-left">
                    <img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" className="logo" alt="KFC"/>
                    <nav>
                        <a href="https://online.kfc.co.in/menu">Menu</a>
                        <a href="https://online.kfc.co.in/offers">Deals</a>
                    </nav>
                </div>
                <div className="header-right">
                    <a href="#" className="signin">
                        <svg className="icon user-icon" viewBox="0 0 24 24"><path d="M12 12c2.8 0 5-2.2 5-5s-2.2-5-5-5-5 2.2-5 5 2.2 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z"/></svg>Sign In
                    </a>
                    <div className="bucket">
                        <img src="https://cdn-icons-png.flaticon.com/512/4936/4936411.png" alt="Bucket"/>
                        <span>0</span>
                    </div>
                </div>
            </header>
        </>
    }
}