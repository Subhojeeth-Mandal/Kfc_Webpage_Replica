import { Component } from "react";
import { footerData } from "../FoodData";
import Footerlist from "./FooterFile/Footerlist";
export default class Footer extends Component{
    render (){
        return (<>
            <footer className="footer">
                <div className="footer-top">
                    <div className="footer-logo">
                        <img src={footerData.brand.logo} alt={footerData.brand.name}/>
                    </div>
                
                    { footerData.columns.map((col)=>(
                            <Footerlist title={col.heading} links={col.links}/>
                    ))}

                     <div className="footer-find">
                        <span className="pin">📍</span>
                        <span>Find A KFC</span>
                    </div>

                    <div className="footer-apps">
                        { footerData.extras.appLinks.map((app)=>(
                            <a href={app.url} className="app-link">
                                <img src={app.icon} alt={app.name}/>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="footer-bottom">

                    <p>{footerData.copyright}</p>
                    
                    <div className="social-icons">
                        { footerData.socialLinks.map((social)=>(
                            <a href={social.url}>
                                <img src={social.icon} alt={social.name} style={{width:"25px"}}/>
                            </a>
                        ))}
                    </div>
                </div>
            
            </footer>

        </>)
    }
}