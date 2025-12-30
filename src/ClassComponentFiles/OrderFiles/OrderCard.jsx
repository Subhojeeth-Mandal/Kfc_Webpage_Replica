import { Component } from "react";
export default class OrderCard extends Component {
    constructor(props) {
        super(props);
    }
    render() {
        // console.log(this.props)
        return <>
            <div className="offer-card">
                    <div className="offer-image">
                        <img src={this.props.url} alt=""/>
                    </div>
                    <div className="offer-content">
                    <h3 style={{height:"40px",fontWeight:"1200"}}>{this.props.text}</h3>
                    <p>{this.props.price}</p>
                    <a href="#">{this.props.details}</a>
                    <button>{this.props.offer}</button>
                </div>
            </div>
        </>;
    }
}