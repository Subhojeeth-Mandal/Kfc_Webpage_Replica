import { Component } from "react";
export default class Footerlist extends Component{
    constructor(props){
        super(props);
    }
    render () {
        console.log(this.props);
        return <>
        <div className="footer-column">
            <h4>{this.props.title}</h4>
            {this.props.links.map((link)=>(
            <a href="#">{link}</a>
            ))}
        </div>
        </>

    }
}