import React from "react"
import DisplayProducts from "./fetchProducts"
import { CustomSpinner } from "./CustomSpinner"
class Counter extends React.Component {
    state = {
        count: 0,
        data:[]
    }
    Increment = () => {
        this.setState({ count: this.state.count + 1 })
    }
    Decrement = () => {
        this.setState({ count: this.state.count - 1 })
    }
    Fetchproducts = () => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(json =>{
                this.setState({data:json})
            })
                
        }
    render() {
        return (
            <div>
                <h1>{this.state.count}</h1>
                <button onClick={this.Increment}>Increment</button>
                <button onClick={this.Decrement}>Decrement</button>
                <button onClick={this.Fetchproducts}>fetchProducts</button>
                {this.state.data.length>0?<>
                <DisplayProducts/>
                </>:<CustomSpinner/>}
            </div>
        )
    }
}
export default Counter