import React from "react";
import axios from "axios";
import url from "./url";
export default class DeleteComponent extends React.Component {
    constructor() {
        super()
        this.state = {
            status: ''
        }
    }

    render() {
        return (
            <div className="container mt-2">
                <h1 className="text-danger">Welcome to Delete Component</h1>
                <form onSubmit={this.delete} className="w-50">
                    <input type="number"
                        placeholder="p_id"
                        name="p_id"
                        className="form-control my-2"></input>
                    <input type='submit' value='Delete' className='btn btn-outline-success'></input>
                </form>
                <h1 className='text-primary'>{this.state.status} </h1>
            </div>
        )
    }
    delete = (e) => {
        e.preventDefault()
        this.setState({
            status: 'Loading'
        })
        let obj = {
            "p_id": parseInt(e.target.p_id.value)
        }
        axios.post(url + '/delete', obj)
            .then((posRes) => {
                this.setState({
                    status: 'Delete ' + posRes.data.delete
                })
            }, (errRes) => {
                console.log(errRes)
            })
    }
}