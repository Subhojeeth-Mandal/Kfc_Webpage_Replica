import { Component } from "react";
import OrderCard from "./OrderFiles/OrderCard";
import { voucherdata } from "../FoodData";
export default class OrderList extends Component {
    render() {
        return <>
        <div id="order-container">
            <section className="offer-section">
                <div className="red-bars">
                <span></span>
                <span></span>
                <span></span>
                </div>
                <h2>SAVE MORE AS YOU ORDER</h2>
                <section className="offers-section">
                    <div className="offers-container">
                        {voucherdata.map((item)=><OrderCard 
                                            url={item.bannerImage}
                                            text={item.title}
                                            price={item.minOrderValue}
                                            details={item.detailsLink}
                                            offer={item.ctaText}
                                            />
                                        )
                                    }
                    </div>
                </section>
            </section>
            
        </div>
        </>
    }
}