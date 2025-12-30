import { Component } from "react";
import FoodCard from "./FoodCard";
import { topfooditems } from "../../FoodData";
export default class TopMenu extends Component {
    render() {
        return <>
        <div id="outer-top">
            <div id="top-left" className="outer-side">
                <div id="left-inner-top"></div>
                <div id="left-inner-bottom">
                    <h3>EPIC BUCKET OF THE DAY</h3>
                </div>
            </div>
            <div id="top-right" className="outer-side">
               {topfooditems.map((item)=>
                    <FoodCard imgurl={item.foodImage} name={item.name}/>
               )}
            </div>
        </div>
        </>
    }
}