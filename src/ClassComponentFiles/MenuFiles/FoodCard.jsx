import { Component } from "react";
export default class FoodCard extends Component {
    constructor(props) {
        super(props);
    }
    render() {
        // console.log(this.props)
        return ( 
        <div className="food-card">
            <img src={this.props.imgurl} alt="food" />
            <h3>{this.props.name}</h3>
        </div>)
    }
}