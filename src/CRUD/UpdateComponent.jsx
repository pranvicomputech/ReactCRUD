import axios from "axios";
import React from "react";
import url from "./url";
export default class UpdateComponent extends React.Component {
    constructor() {
        super()
        this.state = {
            status: ''
        }
    }
    render() {
        return (
            <div className="container mt-2">
                <h1 className="text-warning">Welcome to Update Component</h1>
                <div>
                    <form onSubmit={this.update} className='w-50'>
                        <input type="number"
                            placeholder="p_id"
                            name="p_id"
                            className="form-control my-2"></input>
                        <input type="text"
                            placeholder="p_name"
                            name="p_name"
                            className="form-control my-2"></input>
                        <input type="number"
                            placeholder="p_cost"
                            name="p_cost"
                            className="form-control my-2"></input>
                        <input type='submit' value='Update' className='btn btn-outline-success'></input>
                    </form>
                    <h1 className='text-primary'>{this.state.status} </h1>
                </div>
            </div>
        )
    }
    update = (e) => {
        e.preventDefault()
        this.setState({
            status: 'Loading'
        })
        let obj = {
            "p_id": parseInt(e.target.p_id.value),
            "p_name": e.target.p_name.value,
            "p_cost": parseInt(e.target.p_cost.value)
        }
        axios.post(url + '/update', obj)
            .then((posRes) => {
                this.setState({
                    status: "Update " + posRes.data.update
                })
            }, (errRes) => {
                console.log(errRes)
            })
    }
}